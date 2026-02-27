# Project 1: Simple Counter (The Concept of State)

In this project, we learn how React "remembers" things using something called **State**.

## 1. What is `useState`?
State is like a memory for your component. When you want something to change on the screen (like a number increasing), you must use State.

```javascript
const [count, setCount] = useState(0);
```
- `count`: The actual value (starts at 0).
- `setCount`: The only function allowed to change `count`.
- `0`: The starting (initial) value.

---

## 2. All Conditions & Usage Patterns

### Condition A: Normal Update
The most common way. You just pass the new value.
```javascript
setCount(count + 1);
```
**When to use:** For simple changes where no quick repeated clicks are expected.

### Condition B: Functional Update (Important!)
Sometimes `count` might not be up-to-date if you click very fast.
```javascript
setCount(prevCount => prevCount + 1);
```
**When to use:** ALWAYS use this if the new state depends on the old state. It ensures you have the absolute latest value.

### Condition C: Preventing Negative Values
In many apps, you don't want a counter to go below zero.
```javascript
const handleDecrement = () => {
  if (count > 0) {
    setCount(count - 1);
  }
};
```
**Why:** This is a "Validation Condition" to protect your data.

### Condition D: Resetting to Zero
```javascript
setCount(0);
```
**When to use:** When you want to clear the memory and start fresh.

---

## 3. How it works (Simple Language)
1. You click a button.
2. The `onClick` event triggers a function.
3. That function calls `setCount()`.
4. React realizes the state has changed.
5. React **Re-renders** (refreshes) the component with the new number.

**Analogy:** Imagine a scoreboard at a match. Every time someone scores, the operator presses a button, and the digital display updates. The operator is `setCount`, the score is `count`, and the scoreboard is your React component.
