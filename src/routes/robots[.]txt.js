import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/seo";

const ROBOTS = `User-agent: *
Allow: /

Disallow: /admin
Disallow: /account
Disallow: /login
Disallow: /register
Disallow: /forgot-password
Disallow: /reset-password
Disallow: /mfa
Disallow: /unsubscribe

Sitemap: ${SITE_URL}/sitemap.xml
`;

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async () =>
        new Response(ROBOTS, {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        }),
    },
  },
});