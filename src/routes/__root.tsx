import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, useLocation, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteLayout } from "@/components/layout/SiteLayout";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-20">
      <div className="max-w-lg text-center">
        <p className="eyebrow text-accent">404 · Page not found</p>
        <h1 className="mt-5 font-display text-7xl text-primary">A little off the beaten path.</h1>
        <p className="mt-5 text-sm leading-7 text-muted-foreground">The page you’re looking for doesn’t exist or has moved. Return to the Twin Bird studio and academy overview.</p>
        <div className="mt-7"><Link to="/" className="inline-flex min-h-12 items-center rounded-sm bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-wider text-primary-foreground">Return home</Link></div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-20">
      <div className="max-w-md text-center">
        <h1 className="font-display text-5xl text-primary">This page didn’t load</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">Something went wrong. You can try refreshing or head back home.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="min-h-12 rounded-sm bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-wider text-primary-foreground">Try again</button>
          <a href="/" className="inline-flex min-h-12 items-center rounded-sm border border-primary px-5 py-3 text-xs font-semibold uppercase tracking-wider text-primary">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Twin Bird | Beauty Studio & Professional Academy" },
      { name: "description", content: "Explore the Twin Bird beauty studio and professional academy concept demo in Dharmapuri, Tamil Nadu." },
      { name: "author", content: "Twin Bird concept demo" },
      { property: "og:title", content: "Twin Bird | Beauty Studio & Professional Academy" },
      { property: "og:description", content: "A premium beauty services and professional training website concept." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="en"><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  return (
    <QueryClientProvider client={queryClient}>
      {isAdmin ? <Outlet /> : <SiteLayout><Outlet /></SiteLayout>}
      <Toaster position="bottom-right" closeButton />
    </QueryClientProvider>
  );
}
