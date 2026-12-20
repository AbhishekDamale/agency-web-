/*
  Style reminder: Editorial Growth Ledger — keep the public experience single-page,
  confident, tactile, and conversion-oriented with warm paper, ink navy, coral,
  cobalt, chartreuse, and Space Grotesk + DM Sans.
*/
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Suspense, lazy, useEffect } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

const Home = lazy(() => import("./pages/Home"));
const CompactHome = lazy(() => import("./pages/CompactHome"));
const ExplorePage = lazy(() => import("./pages/ExplorePage"));
const TeamPage = lazy(() => import("./pages/TeamPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PackagesPage = lazy(() => import("./pages/DetailPages").then((m) => ({ default: m.PackagesPage })));
const PastWorkPage = lazy(() => import("./pages/DetailPages").then((m) => ({ default: m.PastWorkPage })));
const ServicesPage = lazy(() => import("./pages/DetailPages").then((m) => ({ default: m.ServicesPage })));

function ContactRoute() {
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => document.getElementById("contact")?.scrollIntoView({ behavior: "auto", block: "start" }));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  return <Home />;
}

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={CompactHome} />
      <Route path={"/studio"} component={Home} />
      <Route path={"/explore"} component={ExplorePage} />
      <Route path={"/team"} component={TeamPage} />
      <Route path={"/work"} component={PastWorkPage} />
      <Route path={"/services"} component={ServicesPage} />
      <Route path={"/packages"} component={PackagesPage} />
      <Route path={"/contact"} component={ContactRoute} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center bg-[#f5f0e8] text-[#131b2e] text-sm font-medium">
                Loading…
              </div>
            }
          >
            <Router />
          </Suspense>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
