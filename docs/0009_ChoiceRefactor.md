# Feature Specification: Strong Typing with Enums for Choice Management

## Title
Enum-Driven Selection Architecture and Conditional Component Logic

## Description
This specification defines the core technical architecture for capturing, storing, and validating user choices across all application pages. To prevent string-typo bugs, enforce code maintainability, and secure downstream business logic, all valid selections must originate from strict, immutable enumerations (Enums). Conditional logic, text rendering, and state updates across all components must evaluate against these Enums using explicit control structures.

### Core Architecture & Constraints
* **Constraint 1:** Single Source of Truth - All interactive options (Event Types, Importance Levels, Regions) must be modeled as strict Enums (simulated via frozen JavaScript objects: `Object.freeze()`). Literal strings or loose variables are prohibited in state mutations.
* **Constraint 2:** Strict Conditional Execution - Components rendering dynamic text or handling state progression must utilize explicit conditional evaluations (`if` or `switch` statements) bound directly to the Enum values.

---

## Technical Specifications: Data Structure (Enums)

The JavaScript layer must declare and maintain three primary frozen objects to represent the valid domain space of the application:

```javascript
const EventType = Object.freeze({
    COMPLEANNO: 'COMPLEANNO',
    MATRIMONIO: 'MATRIMONIO',
    BATTESIMO: 'BATTESIMO',
    ALTRO: 'ALTRO'
});

const ImportanceLevel = Object.freeze({
    MOLTO: 'MOLTO',
    ABBASTANZA: 'ABBASTANZA',
    POCO: 'POCO'
});

const Region = Object.freeze({
    NORD: 'NORD',
    CENTRO: 'CENTRO',
    SUD: 'SUD'
});