# Feature Specification: Page 5 Content & Final Calculation Output Architecture

## Title
Calculation Result Display Screen (Page 5) with State Reset Engine

## Description
This specification details the user interface layout, dynamic styling rules, debug requirements, and system reset logic for the fifth page of the application. This view acts as the primary calculation output screen, presenting a customized final financial recommendation to the user based on previous state selections, and allowing a complete system state clear-down.

### Core Architecture & Constraints
* **Constraint 1:** Cross-State Theme Awareness - The output text color must adapt seamlessly to the host device or user-selected theme interface state (Light vs. Dark mode variants).
* **Constraint 2:** System Mutation Reset - Triggering a rollback from this screen must wipe all transient key-value stores captured across the app lifecycle, returning the core state data completely back to zero.

---

## Page Requirements: Fifth Page (Result Presentation)

### Content & Visual Copy
The layout consists of a structured, vertically centered result stack containing conditional headings, a styled monetary placeholder, and a termination action button:

* **Conditional Main Title (Option A):** `Ecco quanto dovreste regalare a persona ai festeggiati.`
    * *Trigger Condition:* Rendered if the user selected `Matrimonio` on Page 2.
* **Conditional Main Title (Option B):** `Ecco quanto dovreste regalare a persona al festeggiato.`
    * *Trigger Condition:* Rendered if the user selected `Compleanno`, `Battesimo`, or `Altro` on Page 2.

* **Dynamic Subtitle (Formula Placeholder):** * *Text Content:* `123 euro`
    * *Light Theme Styling:* Rendered in standard, readable green typography (e.g., `#28a745`).
    * *Dark Theme Styling:* Rendered in a high-contrast, light green typography variant (e.g., `#85ea9d`).

* **Action Selector:** A prominent action button configured below the subtitle readout:
    * *Text Value:* `Cominciamo da capo`

### Functional Behavior & State Transition
* **Entry State:** `PAGE_5` (Invoked by clicking any regional button choice on Page 4).
* **Debug Logging Sequence:** Immediately upon rendering state confirmation for `PAGE_5`, the system must compile and execute a `console.log()` command that outputs an object or recap string containing all historical values chosen by the user (Event Type, Importance Level, and Region) for inspection.
* **User Interaction:** * The top-left back button (`< Torna indietro`) remains completely visible, allowing standard backward translational routing to `PAGE_4` (`translateX(100%)`).
    * The user clicks the `Cominciamo da capo` button.
* **Exit Trigger:** Clicking `Cominciamo da capo` triggers a global reset function. The application purges all stored selection data from memory, targets `PAGE_1` as the active destination state, and executes a reverse translation transition sequence to slide the container back to the start. Once `PAGE_1` is reached, the top-left back button dynamically hides itself according to the base routing framework rules.