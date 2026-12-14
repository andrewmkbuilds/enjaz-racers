import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";

const SHEET_TITLE = "Enjaz Racers — Sponsorship Enquiries";
const TAB = "Enquiries";
const HEADER = [
  "Received",
  "Company",
  "Contact name",
  "Email",
  "Phone",
  "Website",
  "Interest",
  "Amount",
  "Message",
  "Status",
];

const sheetsFetch = async (token, path, init = {}) => {
  const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });
  if (!response.ok) {
    throw Object.assign(new Error(`Google Sheets ${response.status}`), { status: response.status });
  }
  return response.json();
};

const loadConfig = async (base44) => {
  const [config] = await base44.asServiceRole.entities.SheetConfig.list("-created_date", 1);
  return config || null;
};

const appendRow = (token, spreadsheetId, values) =>
  sheetsFetch(token, `/${spreadsheetId}/values/${TAB}!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, {
    method: "POST",
    body: JSON.stringify({ values }),
  });

const saveConfig = async (base44, config, spreadsheetId) => {
  const record = {
    spreadsheet_id: spreadsheetId,
    spreadsheet_url: `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`,
  };
  if (config) await base44.asServiceRole.entities.SheetConfig.update(config.id, record);
  else await base44.asServiceRole.entities.SheetConfig.create(record);
  return record;
};

// One tracker sheet for the team, created on the first enquiry and reused after.
const createSheet = async (base44, token, config) => {
  const created = await sheetsFetch(token, "", {
    method: "POST",
    body: JSON.stringify({
      properties: { title: SHEET_TITLE },
      sheets: [{ properties: { title: TAB } }],
    }),
  });
  await appendRow(token, created.spreadsheetId, [HEADER]);
  const record = await saveConfig(base44, config, created.spreadsheetId);
  return { id: created.spreadsheetId, url: record.spreadsheet_url };
};

const ensureSheet = async (base44, token) => {
  const config = await loadConfig(base44);
  if (config?.spreadsheet_id) return { id: config.spreadsheet_id, config };
  const created = await createSheet(base44, token, config);
  return { id: created.id, config: null };
};

const formatDate = (value) => {
  const date = value ? new Date(value) : new Date();
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-GB", {
    timeZone: "Asia/Dubai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const SponsorEnquiryInput = z.object({
  company_name: z.string().trim().min(1).max(160),
  contact_name: z.string().trim().min(1).max(160),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(60).optional().default(""),
  website: z.string().trim().max(300).optional().default(""),
  partnership_interest: z.string().trim().max(160).optional().default(""),
  amount: z.string().trim().max(60).optional().default(""),
  message: z.string().trim().min(1).max(3000),
  company_fax: z.string().max(200).optional().default(""),
  elapsed_ms: z.number().int().min(0).max(86400000).optional(),
});

// Bots fill the hidden field or post the instant the form appears. Real
// visitors need a moment, so anything faster than this is treated as automated.
const MIN_FILL_MS = 1200;
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

const looksAutomated = (data) =>
  Boolean(data.company_fax) || (typeof data.elapsed_ms === "number" && data.elapsed_ms < MIN_FILL_MS);

// The public sponsorship form. The handler validates the fields, creates the
// enquiry itself and syncs that one record, so no caller-supplied id is ever
// trusted for a service-role read or update. RAW input keeps the message text
// from ever being read as a formula in the sheet.
export const submitSponsorEnquiry = createServerFn({ method: "POST" })
  .validator(SponsorEnquiryInput)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    // Answer as if accepted and write nothing, so automated submissions learn nothing.
    if (looksAutomated(data)) return { submitted: true, synced: false };

    const { company_fax, elapsed_ms, ...fields } = data;
    const email = fields.email.toLowerCase();

    // One enquiry per address every few minutes keeps a scripted loop from
    // filling the tracker.
    const recent = await base44.asServiceRole.entities.SponsorEnquiry.filter(
      { email, created_date: { $gte: new Date(Date.now() - DUPLICATE_WINDOW_MS).toISOString() } },
      { limit: 1 }
    );
    if ((recent?.items || []).length > 0) return { submitted: true, synced: false };

    const enquiry = await base44.entities.SponsorEnquiry.create({ ...fields, email, status: "new" });

    try {
      const { accessToken } = await base44.asServiceRole.connectors.getConnection("googlesheets");
      const sheet = await ensureSheet(base44, accessToken);

      const row = [
        formatDate(enquiry.created_date),
        enquiry.company_name || "",
        enquiry.contact_name || "",
        enquiry.email || "",
        enquiry.phone || "",
        enquiry.website || "",
        enquiry.partnership_interest || "",
        enquiry.amount || "",
        enquiry.message || "",
        enquiry.status || "new",
      ];

      try {
        await appendRow(accessToken, sheet.id, [row]);
      } catch (error) {
        // A reconnected Google account loses access to the previous tracker file,
        // so start a fresh tracker under the current connection.
        if (error.status !== 403) throw error;
        const recreated = await createSheet(base44, accessToken, await loadConfig(base44));
        await appendRow(accessToken, recreated.id, [row]);
      }

      await base44.asServiceRole.entities.SponsorEnquiry.update(enquiry.id, { synced_to_sheet: true });
      return { submitted: true, synced: true };
    } catch (error) {
      // The enquiry is saved in the app either way.
      return { submitted: true, synced: false };
    }
  });

export const getSponsorSheet = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    if (context.user?.role !== "admin") return { url: null };
    const config = await loadConfig(context.getBase44());
    return { url: config?.spreadsheet_url || null };
  });

const NEWSLETTER_SHEET_TITLE = "Enjaz Racers — Newsletter Signups";
const NEWSLETTER_TAB = "Signups";
const NEWSLETTER_HEADER = ["Signed up", "Email", "Name", "Source"];

const appendValues = (token, spreadsheetId, tab, values) =>
  sheetsFetch(token, `/${spreadsheetId}/values/${tab}!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, {
    method: "POST",
    body: JSON.stringify({ values }),
  });

const createNewsletterSheet = async (base44, token, config) => {
  const created = await sheetsFetch(token, "", {
    method: "POST",
    body: JSON.stringify({
      properties: { title: NEWSLETTER_SHEET_TITLE },
      sheets: [{ properties: { title: NEWSLETTER_TAB } }],
    }),
  });
  await appendValues(token, created.spreadsheetId, NEWSLETTER_TAB, [NEWSLETTER_HEADER]);
  const record = {
    newsletter_spreadsheet_id: created.spreadsheetId,
    newsletter_spreadsheet_url: `https://docs.google.com/spreadsheets/d/${created.spreadsheetId}/edit`,
  };
  if (config) await base44.asServiceRole.entities.SheetConfig.update(config.id, record);
  else await base44.asServiceRole.entities.SheetConfig.create(record);
  return record;
};

// Public footer signup: one record per email, appended to the newsletter sheet.
export const subscribeToNewsletter = createServerFn({ method: "POST" })
  .validator(
    z.object({
      email: z.string().trim().email().max(200),
      name: z.string().trim().max(120).optional(),
      company_fax: z.string().max(200).optional().default(""),
      elapsed_ms: z.number().int().min(0).max(86400000).optional(),
    })
  )
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    // Answer as if accepted and write nothing, so automated submissions learn nothing.
    if (looksAutomated(data)) return { subscribed: true };

    const email = data.email.toLowerCase();

    // Always the same answer, so nobody can use this to test whether an address
    // is already on the list.
    const existing = await base44.asServiceRole.entities.NewsletterSubscriber.filter({ email }, { limit: 1 });
    if ((existing?.items || []).length > 0) return { subscribed: true };

    const subscriber = await base44.asServiceRole.entities.NewsletterSubscriber.create({
      email,
      name: data.name || "",
      source: "Website footer",
    });

    const row = [formatDate(subscriber.created_date), email, subscriber.name || "", "Website footer"];

    try {
      const { accessToken } = await base44.asServiceRole.connectors.getConnection("googlesheets");
      const config = await loadConfig(base44);
      const spreadsheetId =
        config?.newsletter_spreadsheet_id ||
        (await createNewsletterSheet(base44, accessToken, config)).newsletter_spreadsheet_id;

      try {
        await appendValues(accessToken, spreadsheetId, NEWSLETTER_TAB, [row]);
      } catch (error) {
        // A reconnected Google account loses access to the previous file.
        if (error.status !== 403) throw error;
        const recreated = await createNewsletterSheet(base44, accessToken, await loadConfig(base44));
        await appendValues(accessToken, recreated.newsletter_spreadsheet_id, NEWSLETTER_TAB, [row]);
      }

      await base44.asServiceRole.entities.NewsletterSubscriber.update(subscriber.id, { synced_to_sheet: true });
      return { subscribed: true, synced: true };
    } catch (error) {
      // The signup is saved in the app either way.
      return { subscribed: true, synced: false };
    }
  });

export const getNewsletterSheet = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    if (context.user?.role !== "admin") return { url: null };
    const config = await loadConfig(context.getBase44());
    return { url: config?.newsletter_spreadsheet_url || null };
  });

// Deletes the signed-in caller's own account. Admin accounts are removed by
// another administrator, so the app can never lose its owner.
export const deleteMyAccount = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    if (context.user?.role === "admin") {
      throw Object.assign(new Error("Admin accounts are removed by another administrator."), { status: 403 });
    }

    const service = context.getBase44().asServiceRole;
    if (service.entities?.User?.delete) await service.entities.User.delete(context.user.id);
    else await service.users.delete(context.user.id);

    return { deleted: true };
  });