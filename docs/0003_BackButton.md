# Feature Specification: History Navigation (Back Button)

## Title
Top-Left Contextual Back Button

## Description
This specification defines the universal back-navigation mechanic for the application. It introduces a persistent, contextual safety navigation link that allows the user to re-traverse the application's internal state machine backward, returning to the primary landing screen.

### Core Architecture & Constraints
* **Constraint 1:** State Machine Controlled - Activating this feature triggers an internal state change backward (e.g., `PAGE_2` to `PAGE_1`), reversing the current view state.
* **Constraint 2:** Conditional Visibility - The visibility of this navigation asset is directly tied to the active state index. It dynamically hides itself on the initialization page to prevent invalid traversal.

---

## Page Requirements: Universal Navigation Overlay (Page 2 and Beyond)

### Content & Visual Copy
A fixed-position navigation element placed at top-left corner of the viewport:
* **Action Button:** `< Torna indietro`

### Functional Behavior & State Transition
* **Entry State:** Automatically transitions to a visible state whenever the application state machine changes to `PAGE_2` or any subsequent subsequent view.
* **User Interaction:** The user clicks the `< Torna indietro` button.
* **Exit Trigger:** Clicking this button executes a reverse transition event targeting `PAGE_1`, switching the view container visibility back to the initial state.

---

## Page Requirements: First Page (Visibility Exception)

### Content & Visual Copy
* **Action Button Visibility:** Completely hidden or removed from the DOM hierarchy.

### Functional Behavior & State Transition
* **Entry State:** `PAGE_1`.
* **User Interaction:** N/A (The asset is non-existent to the user on this page).
* **Exit Trigger:** Transitioning forward to any future state triggers the visibility routine to render the button again.