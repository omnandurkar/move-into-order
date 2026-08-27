import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { CommandNavigator } from "./components/CommandNavigator";
import { RouteLoading } from "./components/RouteLoading";
import { ThemeProvider } from "./contexts/ThemeContext";

const Home = lazy(() => import("./pages/Home"));
const Arrival = lazy(() => import("./pages/Arrival"));
const Finder = lazy(() => import("./pages/Finder"));
const Labels = lazy(() => import("./pages/Labels"));
const MoveDay = lazy(() => import("./pages/MoveDay"));
const Now = lazy(() => import("./pages/Now"));
const Planner = lazy(() => import("./pages/Planner"));
const Settle = lazy(() => import("./pages/Settle"));
const Signals = lazy(() => import("./pages/Signals"));
const NotFound = lazy(() => import("./pages/NotFound"));


function Router() {
  const [location] = useLocation();
  const reduceMotion = useReducedMotion();
  return (
    <Suspense fallback={<RouteLoading />}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={location} className="route-frame" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -6 }} transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }}>
          <Switch>
            <Route path={"/"} component={Home} />
            <Route path={"/planner"} component={Planner} />
            <Route path={"/move-day"} component={MoveDay} />
            <Route path={"/now"} component={Now} />
            <Route path={"/labels"} component={Labels} />
            <Route path={"/arrival"} component={Arrival} />
            <Route path={"/find"} component={Finder} />
            <Route path={"/settle"} component={Settle} />
            <Route path={"/signals"} component={Signals} />
            <Route path={"/404"} component={NotFound} />
            <Route component={NotFound} />
          </Switch>
        </motion.div>
      </AnimatePresence>
    </Suspense>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <CommandNavigator />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
