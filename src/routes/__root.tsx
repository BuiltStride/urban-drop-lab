import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportVibeError } from "../lib/vibe-error-reporting";
import { Toaster } from "../components/ui/sonner";
import { BagProvider } from "../lib/bag";
import { BagDrawer } from "../components/bag-drawer";

function NotFoundComponent() {
  return (
    <div className="hero-glow flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="label-xs text-accent">404</p>
      <h1 className="mt-6 font-serif text-5xl leading-none text-foreground md:text-7xl">
        Nothing on this rail.
      </h1>
      <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
        The piece you're looking for sold out, moved, or never existed.
      </p>
      <Link
        to="/"
        className="label-xs mt-9 rounded-full border border-foreground/55 px-6 py-3 text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
      >
        Back to the drop
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportVibeError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <p className="label-xs text-accent">Error</p>
      <h1 className="mt-6 font-serif text-4xl text-foreground md:text-5xl">
        This page didn't load
      </h1>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
        Something went wrong on our end. Try again or head back to the drop.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="label-xs cursor-pointer rounded-full border border-foreground/55 px-6 py-3 text-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          Try again
        </button>
        <a
          href="/"
          className="label-xs rounded-full border border-border px-6 py-3 text-muted-foreground transition-colors hover:text-foreground"
        >
          Go home
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SUDIV — Limited Run Streetwear" },
      {
        name: "description",
        content:
          "SUDIV is a small streetwear studio cutting heavyweight basics in fixed runs. Limited run, no restocks.",
      },
      { name: "theme-color", content: "#0b0b0c" },
      { property: "og:title", content: "SUDIV — Limited Run Streetwear" },
      {
        property: "og:description",
        content: "Heavyweight basics in fixed runs. Limited run, no restocks.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Pirata+One&family=Space+Grotesk:wght@300..700&family=Space+Mono:wght@400;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <BagProvider>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
        <BagDrawer />
      </BagProvider>
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "var(--card)",
            color: "var(--card-foreground)",
            border: "1px solid var(--border)",
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            letterSpacing: "0.08em",
          },
        }}
      />
    </QueryClientProvider>
  );
}
