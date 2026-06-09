# TECHNICAL SPECIFICATION: SPA CONTAINER LAYOUT & ANIMATION BOUNDARY FIX

## 1. TITLE
Full-Width Transition Viewport with Centralized Max-Width Constraints

## 2. DESCRIPTION
This specification modifies the layout architecture of the main single page application (SPA) wrapper to resolve visual clipping bugs during horizontal translations. On large monitors, a restricted parent container cuts off sliding pages mid-screen during translateX animations.

To ensure seamless, edge-to-edge transitions across the entire browser viewport, the primary SPA container is updated to scale infinitely (100% width). A dedicated inner layout wrapper (child structural component) is introduced to inherit layout rules and safely house the updated max-width boundary.

### Core Architecture & Constraints
- Constraint 1 (Edge-to-Edge Transition Space): The outer SPA container must span the full width of the screen without layout limits, creating a boundless tracking lane for the CSS translation engine.
- Constraint 2 (Layout and Behavior Inheritance): The new structural child component must mimic the flexbox structure and presentation behaviors originally planned for the top-level container, ensuring no architectural regression.
- Constraint 3 (Scale Expansion): The maximum width threshold of the actual application content field is expanded from 640px to 960px, confined strictly to the new inner layout wrapper.

---

## 3. TECHNICAL SPECIFICATIONS: LAYOUT HIERARCHY REFACTORING

The updated layout configuration alters the DOM tree nesting hierarchy and distributes CSS constraints as follows:

[spa-container] -> Spans 100% Viewport Width (Zero Clipping)
|
└── [spa-content-wrapper] -> Max Width 960px, Centered, Inherits Flexbox Layout

### A. Refactored Outer Parent Element (.spa-container)
- Role: Acts exclusively as the full-viewport canvas and translational slider boundary.
- CSS Layout Rules:
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
  position: relative;
  overflow: hidden;

### B. New Inner Content Wrapper Element (.spa-content-wrapper)
- Role: Acts as the true layout engine, anchoring the visual assets, forms, and pages. It isolates text elements and menus safely inside a clean, readable desktop boundary.
- CSS Layout Rules:
  width: 100%;
  max-width: 960px;
  margin-left: auto;
  margin-right: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  position: relative;

---

## 4. COMPONENT REQUIREMENTS & LAYOUT INTEGRATION

### A. Animation Pipeline Compatibility
During both forward and backward page transitions, the translation properties (transform: translateX) are processed on a container layer that evaluates relative to the full viewport width. This prevents elements from snapping into view prematurely or clipping unexpectedly against an artificial 640px invisible margin line on large desktop displays.

### B. Back Button Header Layer Integration
The top-left navigation control banner (< Torna indietro) must match the width parameters of the new child .spa-content-wrapper (max-width: 960px) rather than bleeding to the absolute far-left edge of the screen, ensuring ergonomic alignment with centered text titles across all pages.