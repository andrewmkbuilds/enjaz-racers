import { createFileRoute } from "@tanstack/react-router";
import AccountSettings from "@/components/account/AccountSettings";

export const Route = createFileRoute("/_authed/account")({
  ssr: false,
  component: AccountSettings,
});