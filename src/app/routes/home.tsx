import { useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { AppStateProvider, useAppState, PAGE_ORDER, type AppPage } from "../context/AppState";
import { NavigationCtx } from "../context/NavigationContext";
import WelcomeScreen from "../components/WelcomeScreen";
import EventSelectionScreen from "../components/EventSelectionScreen";
import ImportanceSelectionScreen from "../components/ImportanceSelectionScreen";
import RegionalSelectionScreen from "../components/RegionalSelectionScreen";
import ResultScreen from "../components/ResultScreen";
import BackButton from "../components/BackButton";

function PageRenderer() {
  const { currentPage, setPage, resetSelections } = useAppState();
  const containerRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);

  // Lock all inter-page scroll inputs
  useEffect(() => {
    const preventDefault = (e: Event) => {
      const container = containerRef.current;
      if (!container || isAnimatingRef.current) {
        e.preventDefault();
      }
    }
    const opts: AddEventListenerOptions = { passive: false };
    const handleKey = (e: KeyboardEvent) => {
      const scrollKeys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
      if (scrollKeys.includes(e.key)) e.preventDefault();
    };
    window.addEventListener("wheel", preventDefault, opts);
    window.addEventListener("touchmove", preventDefault, opts);
    window.addEventListener("keydown", handleKey, opts);
    console.log("added");
    return () => {
      console.log("remoed");
      window.removeEventListener("wheel", preventDefault);
      window.removeEventListener("touchmove", preventDefault);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  function runAnimation(targetPage: AppPage, direction: "forward" | "backward", onSwap?: () => void) {
    const container = containerRef.current;
    if (!container || isAnimatingRef.current) return;

    isAnimatingRef.current = true;
    const slideOut    = direction === "forward" ? "-100%" : "100%";
    const slideInFrom = direction === "forward" ? "100%"  : "-100%";

    // Phase 1 — slide current content off-screen
    container.style.pointerEvents = "none";
    void container.offsetHeight;
    container.style.transition = "transform 0.35s ease-in";
    container.style.transform  = `translateX(${slideOut})`;

    container.addEventListener("transitionend", function onSlideOut(e: TransitionEvent) {
      if (e.target !== container || e.propertyName !== "transform") return;
      container.removeEventListener("transitionend", onSlideOut);

      // Phase 2 — run optional side-effects + swap content, then snap to opposite side
      flushSync(() => {
        onSwap?.();
        setPage(targetPage);
      });
      container.style.transition = "none";
      container.style.transform  = `translateX(${slideInFrom})`;

      // Phase 3 — slide new content into view
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          container.style.transition = "transform 0.35s ease-out";
          container.style.transform  = "translateX(0)";

          container.addEventListener("transitionend", function onSlideIn(e: TransitionEvent) {
            if (e.target !== container || e.propertyName !== "transform") return;
            container.removeEventListener("transitionend", onSlideIn);
            // Phase 4 — restore interaction
            container.style.pointerEvents = "auto";
            isAnimatingRef.current = false;
          });
        });
      });
    });
  }

  function navigate(targetPage: AppPage) {
    const currentIdx = PAGE_ORDER.indexOf(currentPage);
    const targetIdx  = PAGE_ORDER.indexOf(targetPage);
    if (currentIdx === targetIdx) return;
    runAnimation(targetPage, targetIdx > currentIdx ? "forward" : "backward");
  }

  function goBack() {
    const idx = PAGE_ORDER.indexOf(currentPage);
    if (idx > 0) navigate(PAGE_ORDER[idx - 1]);
  }

  function resetAndGoHome() {
    runAnimation("PAGE_1", "backward", resetSelections);
  }

  return (
    <NavigationCtx.Provider value={{ navigate, goBack, resetAndGoHome }}>
      <div className="spa-container" ref={containerRef}>
        <div className="spa-content-wrapper">
          <div className="nav-banner">
            <BackButton />
          </div>
          <div className="page-content">
            {currentPage === "PAGE_1" && <WelcomeScreen />}
            {currentPage === "PAGE_2" && <EventSelectionScreen />}
            {currentPage === "PAGE_3" && <ImportanceSelectionScreen />}
            {currentPage === "PAGE_4" && <RegionalSelectionScreen />}
            {currentPage === "PAGE_5" && <ResultScreen />}
          </div>
        </div>
      </div>
    </NavigationCtx.Provider>
  );
}

export default function Home() {
  return (
    <AppStateProvider>
      <PageRenderer />
    </AppStateProvider>
  );
}

