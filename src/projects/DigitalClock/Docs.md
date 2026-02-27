# Project 3: Digital Clock (Life Cycle & Side Effects)

In this project, we explore how to make things happen in the background using **`useEffect`**.

## 1. What is `useEffect`?
`useEffect` is a special tool in React that lets you synchronize your component with something outside of it (like a timer, a database, or the browser's console).

In our clock, we use it to start a `setInterval` timer.

```javascript
useEffect(() => {
  // Logic goes here
}, [dependencies]);
```

---

## 2. All Conditions & Life Cycle Stages

### Condition A: The "Mount" (Starting)
When the component first appears on the screen, the code inside `useEffect` runs.
- **Usage**: Setting up a timer, fetching data from an API.

### Condition B: The Dependency Array `[]`
- If you pass an **Empty Array `[]`**: The effect runs ONLY ONCE when the app starts.
- If you pass **Variables `[count]`**: The effect runs every time `count` changes.
- If you pass **Nothing**: The effect runs on EVERY single refresh (not recommended for timers!).

### Condition C: The "Unmount" (Cleaning Up)
This is the most important "condition" for advanced React. If you start a timer but don't stop it, it will keep running even if the clock is gone! This creates a **Memory Leak**.

```javascript
return () => {
  clearInterval(intervalId); // Stop the timer!
};
```
**Lesson:** Always clean up what you started.

### Condition D: Logic vs. UI
Notice how we calculate the 12h/24h format inside a separate function `formatTime`.
- **Condition**: If `is24Hour` is true, show 0-23. If false, show 1-12 with AM/PM.
- This is a "Formatting Condition" based on user preference state.

---

## 3. How it works (Simple Language)
1. The App starts.
2. `useEffect` runs once and tells the browser: "Every 1 second, tell me the new time."
3. Every second, the browser says "It's time!", and we call `setTime(new Date())`.
4. Because the state `time` changed, React refreshes the screen.
5. You see the clock ticking!

**Analogy:** Imagine subscribing to a magazine.
- `useEffect` is you sending the subscription form.
- The `interval` is the postman delivering the magazine every month.
- `setTime` is you reading the new magazine.
- `cleanup` (return) is you canceling the subscription so magazines don't pile up at your door if you move away.
