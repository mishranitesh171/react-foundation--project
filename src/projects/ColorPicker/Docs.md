# Project 2: Color Picker (Controlled Components)

In this project, we learn how to handle user inputs (typing, selecting) so that React always stays in control. We call this a **Controlled Component**.

## 1. What is a "Controlled Component"?
Normally, an `<input>` handles its own text. But in React, we want the **State** to be the boss.
- The input **value** is set by the state.
- The state is updated by the input **onChange**.

```javascript
<input 
  type="text" 
  value={color} 
  onChange={(e) => setColor(e.target.value)} 
/>
```

---

## 2. All Conditions & Usage Patterns

### Condition A: The 'onChange' Event
The `onChange` event fires every time you type a letter or move the color slider.
- `event.target`: refers to the input field itself.
- `event.target.value`: refers to the text inside the field.

### Condition B: Multiple Inputs, One State
In our project, we have a **Color Picker** AND a **Text Box** both connected to the `color` state.
- If you move the slider, the text box updates.
- If you type a HEX code, the slider moves.
**Lesson:** One state can drive many parts of the UI.

### Condition C: Validation on Input
What if the user types a wrong color code?
```javascript
const handleColorChange = (e) => {
  const val = e.target.value;
  // Condition: Only update if it starts with #
  if (val.startsWith('#')) {
    setColor(val);
  }
};
```

### Condition D: Value vs. DefaultValue
- `value`: Makes it a controlled component (State in control).
- `defaultValue`: Makes it uncontrolled (Input in control, React only sets it once at start).
**Rule:** Use `value` 99% of the time in React.

---

## 3. How it works (Simple Language)
1. User interacts with the input (clicks or types).
2. The browser sends an "Event".
3. Our `onChange` function catches that event.
4. We extract the new value using `e.target.value`.
5. We update the `color` state using `setColor()`.
6. React re-renders the component.
7. The background color of the preview div changes instantly!

**Analogy:** Imagine a steering wheel in a car. The wheel (Input) doesn't turn the tires (Result) directly. Instead, the wheel tells the car's computer (State), and the computer turns the tires. This way, the computer can check if the turn is safe (Validation) before acting.
