# Feature Specification: Page 3 Content & Dynamic Copy Architecture

## Title
Context-Aware Importance Assessment Screen (Page 3) and Page 4 Stub

## Description
This specification details the user interface layout and functional routing for the third page of the application lifecycle. This screen introduces conditional copy logic based on data captured from the previous view state (Page 2) and presents a grading system to evaluate the user's relationship with the recipient(s).

### Core Architecture & Constraints
* **Constraint 1:** Contextual Logic Engine - The main header text must dynamically evaluate the payload from the Page 2 state tracking to alter grammar rules seamlessly (singular vs. plural target text).
* **Constraint 2:** Unified Navigation Structure - Standard transitional behavior rules, interaction locks, and the relative top-left back button logic remain fully operational during traversal.

---

## Page Requirements: Third Page (Importance Selection)

### Content & Visual Copy
The view dynamically alters its primary text asset based on the specific historical choice captured during the Page 2 state transition:

* **Conditional Main Title (Option A):** `Quanto é importante il festeggiato?`
    * *Trigger Condition:* Rendered if the user selected `Compleanno`, `Battesimo`, or `Altro` on Page 2.
* **Conditional Main Title (Option B):** `Quanto sono importanti i festeggiati?`
    * *Trigger Condition:* Rendered if the user selected `Matrimonio` on Page 2.

* **Action Selectors:** Three standalone choice buttons placed below the dynamic title:
    1. `Molto`
    2. `Abbastanza`
    3. `Poco`

### Functional Behavior & State Transition
* **Entry State:** `PAGE_3` (Invoked by clicking any event category button on Page 2).
* **User Interaction:** The top-left back button (`< Torna indietro`) remains completely visible. The user clicks any of the three relationship-importance categories.
* **Exit Trigger:** Clicking *any* of the three importance selectors triggers a forward state mutation inside the transition controller. This initiates the container transition animation (`translateX(-100%)`), passing state control forward to `PAGE_4`.

---

## Page Requirements: Fourth Page (Placeholder Stub)

### Content & Visual Copy
The fourth view serves as the developmental destination point for subsequent application logic updates. It features basic text asset placement:
* **Main Text:** `Not implemented yet`

### Functional Behavior & State Transition
* **Entry State:** `PAGE_4` (Reached via the forward animation sequence from any choice path selected on Page 3).
* **User Interaction:** The top-left back button remains persistently visible. Clicking the back button targets `PAGE_3` in a reverse translational animation flow (`translateX(100%)`), reconstructing the importance selection menu with the correct conditional copy preserved.
* **Exit Trigger:** None. This page acts as a temporary terminus for the current application structure layout.
* 