# Feature Specification: Page 2 Content & Navigation Architecture

## Title
Event Type Selection Screen (Page 2) and Page 3 Stub

## Description
This specification details the user interface layout and functional routing for the second page of the application lifecycle. Accessible exclusively through the state machine's forward transition engine, this screen prompts the user to select the specific category of celebration they are attending to feed subsequent calculation algorithms.

### Core Architecture & Constraints
* **Constraint 1:** State Machine Controlled - The choices present unique interactive elements, but all map to a single forward state event targeting the step 3 placeholder container.
* **Constraint 2:** Unified Navigation Structure - The template rules, dynamic entry animation (sliding in from the right), top-left back button visibility, and interaction blocking apply entirely during loading and traversal.

---

## Page Requirements: Second Page (Event Type Selection)

### Content & Visual Copy
The view consists of a structured layout containing a single informational heading followed by a vertically grouped set of choice triggers:
* **Main Title:** `A quale festa parteciperete?`
* **Action Selectors:** Four unique standalone choice buttons configured with the following localized text values:
    1. `Compleanno`
    2. `Matrimonio`
    3. `Battesimo`
    4. `Altro`

### Functional Behavior & State Transition
* **Entry State:** `PAGE_2` (Invoked by clicking the initial greeting action on the previous view).
* **User Interaction:** The top-left back button (`< Torna indietro`) becomes visible. The user clicks any of the four defined celebratory categories.
* **Exit Trigger:** Clicking *any* of the four category choices flags a forward state mutation inside the transition controller. This initiates the container transition animation and passing state control forward to `PAGE_3`.

---

## Page Requirements: Third Page (Placeholder Stub)

### Content & Visual Copy
The third view acts as a developmental destination point for subsequent programmatic updates. It features basic text asset placement:
* **Main Text:** `Not implemented yet`

### Functional Behavior & State Transition
* **Entry State:** `PAGE_3` (Reached via the forward animation sequence from any choice path selected on Page 2).
* **User Interaction:** The top-left back button remains persistently visible. Clicking the back button targets `PAGE_2` in a reverse translational animation flow (`translateX(100%)`), instantly reconstructing the selection menu setup.
* **Exit Trigger:** None. This page acts as a temporary terminus for the current application structure layout.