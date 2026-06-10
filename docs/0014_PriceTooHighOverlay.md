# Feature Specification: Post-Calculation Feedback Modal

## Title
Contextual Retention Modal with Price Adjustment Logic

## Description
This specification details the requirement for a modal overlay that triggers dynamically upon entering the final page (Page 5). The modal serves as a contextual feedback loop, offering the user a one-time opportunity to adjust the final calculation downward based on perceived value, while remaining locked to prevent accidental dismissal.

### Core Architecture & Constraints
* **Constraint 1:** Non-Dismissible Modality - The overlay functions as a strict modal window. Clicking outside the boundary box (on the backdrop overlay) will not close or dismiss the window. It can only be cleared via explicit button interaction.
* **Constraint 2:** Persistent Landing Trigger - The 5-second initialization timer executes every time Page 5 gains active state focus, regardless of whether the user reached the page via forward routing or backward traversal.
* **Constraint 3:** Historical Boundary Safety - Adjusting the price downward shifts the value exactly one step back on the custom threshold ladder, while strictly respecting the global minimum floor limit.
* **Constraint 4:** Type-Safe User Selections - The interactive choices presented within the modal overlay window must map directly to a frozen JavaScript object enumeration.
* **Constraint 5:** Unified Control Flow - Conditional logic blocks determining whether to drop the calculation threshold or maintain the current value must evaluate explicit `if` statements against the defined Enum keys.

---

## Technical Specifications

### Data Structure (Enum)

The JavaScript layer must declare, freeze, and maintain the following enumeration token to represent the valid input domain space for the feedback overlay component:

```javascript
const FeedbackChoice = Object.freeze({
    SI: 'SI',
    NO: 'NO'
});
```

---

### Timer & Overlay Lifecycle

#### 1. Debounced Trigger Mechanics
* Every time the application state machine transitions to `PAGE_5`, a JavaScript `setTimeout` loop initialized at `5000ms` (5 seconds) must be queued.
* If the user leaves Page 5 (via the top-left back button) before the 5 seconds elapse, the pending timeout instance must be explicitly cleared via `clearTimeout()` to prevent the modal from firing over other screens.

#### 2. Interaction Invalidation
* Once the timer fires, the overlay wrapper transitions to a visible state (`opacity: 1`, `visibility: visible`).
* The backdrop layout must block pointer interaction with the underlying page structure, focusing keyboard and click capture natively onto the modal inner container.

---

## Page Requirements: Modal Component Layout

### Content & Visual Copy
The modal window contains a centered informational prompt and two primary feedback paths:
* **Main Title:** `Credi sia troppo?`
* **Action Selector (Affirmative):** `Si`
* **Action Selector (Negative):** `No`

### Adaptive Theme Styling
The color palettes for the buttons are tightly bound to the system's active theme state to guarantee WCAG-compliant legibility:

| Interface Element | Light Theme Styling | Dark Theme Styling |
| :--- | :--- | :--- |
| **"Si" Button Text** | Standard Red (e.g., `#dc3545`) | Lighter/Vibrant Red (e.g., `#ff6b6b`) |
| **"No" Button Text** | Standard Green (e.g., `#28a745`) | Lighter/Vibrant Green (e.g., `#85ea9d`) |

---

## Functional Behavior & Mutation Logic

When the user interacts with the modal controls, the following state machine routines are performed sequentially:

### 1. The "No" Execution Path
1. The user clicks the `"No"` button.
2. The modal container is removed from view via CSS transition toggles.
3. No data mutations occur; the calculated value remains unchanged.

### 2. The "Si" Execution Path
1. The user clicks the `"Si"` button.
2. The engine reads the current finalized price ($P_{final}$) rendered on the page.
3. **Threshold Decoupling Routine:** The price is shifted downward to the immediate preceding value on the custom threshold array defined in the refinement specifications: `[10, 15, 20, 25, 30, 50, 100]`.
    * *Example A:* If the current price is `150` (Step of 50 above 100), it drops down to `100`.
    * *Example B:* If the current price is `25`, it drops down to `20`.
    * *Example C:* If the current price is `10`, it remains `10` (Floor limit restriction enforcement).
4. **Boundary Validation:** The mutation engine checks that the new value is not lower than the absolute base price of `10`. If the logic calculates a value below `10`, it clamps firmly at `10`.
5. The DOM text nodes on Page 5 update instantly to reflect the adjusted price.
6. The modal container is dismissed.