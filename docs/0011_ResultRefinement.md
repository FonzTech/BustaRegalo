# Feature Specification: Financial Value Floor and Custom Rounding Ladder

## Title
Minimum Boundary Protection and Ceiling-Threshold Rounding Engine

## Description
This specification updates the financial calculation engine logic executed prior to rendering Page 5. It enforces two strict post-processing mathematical constraints on the raw multiplicative product ($P_{raw}$): a strict baseline boundary (floor protection) and a stepped ceiling-rounding algorithm based on custom financial step-brackets.

### Core Architecture & Constraints
* **Constraint 1:** Floor Protection - The calculated output can never drop beneath the static base price of 10 euros, regardless of how heavily the multiplier scalars diminish the total.
* **Constraint 2:** Non-Linear Step Rounding - Standard mathematical rounding (`Math.round()` or `Math.ceil()`) is bypassed in favor of a structural matching ladder to align with natural cash-gift behavior.

---

## Technical Specifications: Calculation Pipeline

Once the raw price is derived from the base formula ($P_{raw} = 10 \times M_{event} \times M_{importance} \times M_{region}$), it must pass sequentially through the following two middleware filters:

### Phase 1: Minimum Price Verification (Floor Constraint)
The engine applies a baseline clamping function. If the raw formula results in an amount lower than the base price ($B = 10$), the value is immediately forced to 10.

$$P_{clamped} = \max(P_{raw}, 10)$$

### Phase 2: Threshold Ceiling-Rounding Ladder
The clamped price ($P_{clamped}$) is evaluated against a fixed array of financial tier thresholds: `[10, 15, 20, 25, 30, 50, 100]`. The value must be rounded up to the nearest matching ceiling value.

* **Condition A (Under or Equal to 100):** The value becomes the first element in the array `[10, 15, 20, 25, 30, 50, 100]` that is greater than or equal to $P_{clamped}$.
* **Condition B (Greater than 100):** The value must be rounded up to the next highest multiple of 50. This is expressed programmatically as:
  $$P_{final} = \lceil P_{clamped} / 50 \rceil \times 50$$

---

## Evaluation Test Cases

The JavaScript utility method must pass the following structural validation states before passing the final string token to the Page 5 DOM:

| Input Raw Value ($P_{raw}$) | Clamped & Rounding Logic Path | Final Rendered Integer ($P_{final}$) |
| :--- | :--- | :--- |
| **7.00** | Clamped to min 10 $\rightarrow$ Matches tier `10` | **10** |
| **11.25** | Greater than 10 $\rightarrow$ Rounds up to next tier `15` | **15** |
| **16.50** | Greater than 15 $\rightarrow$ Rounds up to next tier `20` | **20** |
| **22.50** | Greater than 20 $\rightarrow$ Rounds up to next tier `25` | **25** |
| **28.10** | Greater than 25 $\rightarrow$ Rounds up to next tier `30` | **30** |
| **124.00** | Exceeds 100 $\rightarrow$ $\lceil 124 / 50 \rceil \times 50 = 3 \times 50$ | **150** |

---

## Component Requirements & Control Flow
* **Implementation Placement:** This logic must be encapsulated in a pure utility function (e.g., `getFinalRoundedGiftAmount(rawPrice)`) within the state machine code.
* **State Cleanliness:** The raw fraction calculation should not overwrite historical choice parameters; it should only serve as the input formatter right before the final presentation container executes its CSS translation layout swap.