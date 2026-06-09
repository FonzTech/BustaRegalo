# Feature Specification: Financial Calculation Engine Matrix

## Title
Enum-Based Multiplier Formula Engine

## Description
This specification details the core mathematical logic for calculating the final recommended gift amount displayed on Page 5. The total amount is computed dynamically by applying a series of scalar coefficients (multipliers) to a fixed base monetary unit. These coefficients are explicitly mapped against the previously defined application Enums.

### Core Architecture & Constraints
* **Constraint 1:** Single Formula Expression - The total amount must be derived through a pure multiplicative chain of state variables to ensure predictable, deterministic output.
* **Constraint 2:** Mathematical Precision - Because the multipliers introduce floating-point decimals, the calculation engine must guarantee that the final numeric output is rounded appropriately before rendering it alongside the currency symbol.

---

## Technical Specifications: The Formula Matrix

The application state machine evaluates the final price ($P$) using the following formal equation:

$$P = B \times M_{event} \times M_{importance} \times M_{region}$$

Where:
* **$B$ (Base Price):** A constant value of **10** (representing €10.00 per person).
* **$M_{event}$:** The multiplier corresponding to the selected `EventType` Enum.
* **$M_{importance}$:** The multiplier corresponding to the selected `ImportanceLevel` Enum.
* **$M_{region}$:** The multiplier corresponding to the selected `Region` Enum.

---

## Coefficient Mapping Tables

The internal calculation utility maps the frozen Enum keys to their respective scalar multipliers using explicit control blocks or key-value indices:

### 1. Event Type Multipliers ($M_{event}$)
| Enum Value (`EventType`) | Multiplier Value |
| :--- | :--- |
| `COMPLEANNO` | `1.0` |
| `ALTRO` | `1.5` |
| `BATTESIMO` | `2.2` |
| `MATRIMONIO` | `3.0` |

### 2. Importance Level Multipliers ($M_{importance}$)
| Enum Value (`ImportanceLevel`) | Multiplier Value |
| :--- | :--- |
| `POCO` | `0.75` |
| `ABBASTANZA` | `1.0` |
| `MOLTO` | `1.25` |

### 3. Regional Multipliers ($M_{region}$)
| Enum Value (`Region`) | Multiplier Value |
| :--- | :--- |
| `NORD` | `0.9` |
| `CENTRO` | `1.1` |
| `SUD` | `1.25` |

---

## Component Requirements & Execution Flow

### 1. Page 5 Calculation Lifecycle Trigger
* **Execution Timing:** The math calculation must execute cleanly within the state transition callback sequence immediately *before* Page 5 completes its slide-in animation.
* **Sanitization:** The resulting numeric value must be passed through a rounding function (e.g., `Math.round()`) to ensure the user is presented with a clean integer value without decimals inside the DOM container element (replacing the temporary placeholder string `"123 euros"`).