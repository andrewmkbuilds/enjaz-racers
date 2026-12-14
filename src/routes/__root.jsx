import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { Base44Scripts } from "base44:document";
import appCss from "@/index.css?url";

export const Route = createRootRoute({
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "color-scheme", content: "light dark" },
      { name: "theme-color", content: "#F4F2EB", media: "(prefers-color-scheme: light)" },
      { name: "theme-color", content: "#082135", media: "(prefers-color-scheme: dark)" },
      { title: "Enjaz Racers — STEM Racing Team, Dubai" },
      {
        name: "description",
        content:
          "Enjaz Racers is a STEM Racing team based in Dubai, UAE. Engineering, design, manufacturing and racing — built to outpace expectations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Enjaz Racers" },
      {
        property: "og:image",
        content:
          "https://media.base44.com/images/public/user_68e0e4f99095a68d740562de/9555fe7c01a9cef03dafad53115dc36d_LogoWide.png",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "icon",
        type: "image/png",
        href: "https://media.base44.com/images/public/user_68e0e4f99095a68d740562de/65d639eca20b696201e52b66a6925010_LogoRound.png",
      },
      {
        rel: "apple-touch-icon",
        href: "https://media.base44.com/images/public/user_68e0e4f99095a68d740562de/65d639eca20b696201e52b66a6925010_LogoRound.png",
      },
      { rel: "preconnect", href: "https://api.fontshare.com" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <AuthProvider>
        <Outlet />
        <Toaster />
      </AuthProvider>
    </ThemeProvider>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {children}
        <Base44Scripts />
        <Scripts />
      </body>
    </html>
  );
}