import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CourseProgressProvider } from "./contexts/CourseProgressContext";
import Home from "./pages/Home";
import Course from "./pages/Course";
import ModuleDetail from "./pages/ModuleDetail";
import Podcast from "./pages/Podcast";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/course"} component={Course} />
      <Route path={"/module/:id"} component={ModuleDetail} />
      <Route path={"/podcast"} component={Podcast} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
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
        <CourseProgressProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </CourseProgressProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
