# Feature Specification: Page 4 Content & Regional Selection Architecture

## Title
Regional Selection Screen (Page 4) and Page 5 Stub

## Description
This specification details the user interface layout and functional routing for the fourth page of the application lifecycle. This screen captures geographical data from the user to help calibrate regional cost-of-living variables in subsequent calculation algorithms.

### Core Architecture & Constraints
* **Constraint 1:** State Machine Controlled - The choices present unique macro-regional triggers, but all map to a single forward state event targeting the step 5 placeholder container.
* **Constraint 2:** Unified Navigation Structure - The standard translational behavior rules, interaction locks, and the relative top-left back button logic remain fully operational during traversal.

---

## Page Requirements: Fourth Page (Regional Selection)

### Content & Visual Copy
The view consists of a structured layout containing a single informational heading followed by a vertically grouped set of choice triggers:
* **Main Title:** `Dove vivi?`
* **Action Selectors:** Three unique standalone choice buttons configured with the following localized text values representing macro-regions of Italy:
    1. `Nord`
    2. `Centro`
    3. `Sud`

### Functional Behavior & State Transition
* **Entry State:** `PAGE_4` (Invoked by clicking any relationship-importance button on Page 3).
* **User Interaction:** The top-left back button (`< Torna indietro`) remains completely visible. The user clicks any of the three regional categories.
* **Exit Trigger:** Clicking *any* of the three regional selectors flags a forward state mutation inside the transition controller. This initiates the container transition animation (`translateX(-100%)`), passing state control forward to `PAGE_5`.

---

## Page Requirements: Fifth Page (Placeholder Stub)

### Content & Visual Copy
The fifth view acts as a developmental destination point for subsequent programmatic updates. It features basic text asset placement:
* **Main Text:** `Not implemented yet`

### Functional Behavior & State Transition
* **Entry State:** `PAGE_5` (Reached via the forward animation sequence from any choice path selected on Page 4).
* **User Interaction:** The top-left back button remains persistently visible. Clicking the back button targets `PAGE_4` in a reverse translational animation flow (`translateX(100%)`), reconstructing the regional selection menu setup.
* **Exit Trigger:** None. This page acts as a temporary terminus for the current application structure layout.