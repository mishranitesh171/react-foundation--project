# Project 5: BMI Calculator (Forms & Calculations)

This project explains how to handle **Forms**, **Math**, and **Conditional Rendering** (showing/hiding things).

## 1. What is `onSubmit`?
In standard HTML, clicking "Submit" in a form refreshes the page. In React, we want to stop that and handle the data ourselves.

```javascript
const calculateBMI = (e) => {
  e.preventDefault(); // This is the "Magic Condition" to stop refresh
  // ... our logic
};
```

---

## 2. All Conditions & Logic Patterns

### Condition A: Input Types
We use `type="number"`. 
- **Wait!** In React, `event.target.value` always returns a **String**, even if the type is number.
- **Correction**: We might need to use `Number(value)` if we want to do strict math, though JS often converts it automatically during multiplication.

### Condition B: Empty Field Validation
Before calculating, we must check if the user actually typed anything.
```javascript
if (!weight || !height) {
  alert('Please fill out the form');
  return; // Stop the function here
}
```

### Condition C: Multi-if Result Logic
The BMI result is just a number. But humans need to know what it means. We use a "Switch" or "If-Else Chain" to interpret it.
- **Underweight**: < 18.5
- **Healthy**: 18.5 - 24.9
- **Overweight**: 25+
**Lesson**: Using conditions to turn data into useful info.

### Condition D: The Reset (Wiping the slate)
Forms need a way to clear everything.
- **Usage**: Setting all input states back to empty strings or null.

---

## 3. How it works (Simple Language)
1. You fill in your weight and height.
2. You click "Submit".
3. We stop the page from refreshing (`preventDefault`).
4. We check if you forgot any fields (Validation).
5. We do the math: `weight / (height * height)`.
6. We look at the result and decide if it's "Healthy" or not (Comparison).
7. We save the result in the `bmi` state.
8. React sees `bmi` is no longer null and **Reveals** the result box!

**Analogy:** Imagine a vending machine.
- **Weight/Height**: The coins you put in.
- **Submit**: You pressing the button for a drink.
- **Validation**: The machine checking if you put enough money or if the product is in stock.
- **The Result**: The drink falling into the tray for you to see.
