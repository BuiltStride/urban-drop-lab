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
import type React from "react";

import appCss from "../styles.css?url";
import { reportVibeError } from "../lib/vibe-error-reporting";
import { Toaster } from "../components/ui/sonner";
import { BagProvider } from "../lib/bag";
import { BagDrawer } from "../components/bag-drawer";
import { AvailabilityPanel } from "../components/drop/availability-panel";
import { DropProvider } from "../drops/drop-context";
import { ACTIVE_DROP, getLooks } from "../drops";
import { SmoothScrollProvider } from "../motion/smooth-scroll";
import { Wordmark } from "../components/brand";

const FIRST = getLooks(ACTIVE_DROP)[0]?.colorway;
const BRAND = ACTIVE_DROP.brand.name;

/**
 * Runs before first paint. On the home page, with motion allowed, it hides the
 * elements the hero intro owns (CSS: html.js-intro [data-intro]) so the intro
 * starts from nothing instead of flashing the finished page.
 */
const INTRO_GUARD = `(function(){try{var d=document.documentElement;if(location.pathname==="/"&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("js-intro")}}catch(e){}})();`;

function NotFoundComponent() {
  return (
    <div className="grain relative flex min-h-[100svh] flex-col items-center justify-center bg-field px-6 text-center text-ink">
      <Wordmark />
      <h1 className="mt-10 font-wall text-[clamp(5rem,22vw,16rem)] text-trim">404</h1>
      <p className="mt-6 max-w-sm text-base leading-relaxed text-ink/80">
        This page isn't part of the drop. It may have moved, or the link is wrong.
      </p>
      <Link to="/" className="btn-trim mt-10">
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
    <div className="flex min-h-[100svh] flex-col items-center justify-center bg-ground px-6 text-center text-ink">
      <Wordmark />
      <h1 className="mt-10 font-head text-5xl md:text-7xl">This page didn't load</h1>
      <p className="mt-5 max-w-sm text-base leading-relaxed text-ink/80">
        Something went wrong on our side. Try again, or go back to the drop.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="btn-trim cursor-pointer"
        >
          Try again
        </button>
        <a href="/" className="btn-line">
          Go to the drop
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: `${BRAND} — ${ACTIVE_DROP.name}` },
      { name: "description", content: `${BRAND} ${ACTIVE_DROP.name}. ${ACTIVE_DROP.lede}` },
      { name: "theme-color", content: ACTIVE_DROP.theme.ground },
      { property: "og:title", content: `${BRAND} — ${ACTIVE_DROP.name}` },
      { property: "og:description", content: ACTIVE_DROP.lede },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "preload",
        href: "/fonts/big-shoulders-display-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/archivo-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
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
    <html
      lang="en"
      className="dark"
      suppressHydrationWarning
      style={
        FIRST
          ? ({
              "--field": FIRST.field,
              "--trim": FIRST.trim,
              "--on-trim": FIRST.onTrim,
            } as React.CSSProperties)
          : undefined
      }
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_GUARD }} />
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
      <SmoothScrollProvider>
        <DropProvider>
          <BagProvider>
            {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
            <Outlet />
            <AvailabilityPanel />
            <BagDrawer />
          </BagProvider>
        </DropProvider>
      </SmoothScrollProvider>
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "var(--ink)",
            color: "var(--ground)",
            border: "0",
            borderRadius: "99px",
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: "13px",
            letterSpacing: "0.02em",
          },
        }}
      />
    </QueryClientProvider>
  );
}
