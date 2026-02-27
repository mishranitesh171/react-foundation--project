# Project 4: To-Do List (Lists & Arrays)

This project teaches how to handle groups of things (Arrays) and how to update them properly.

## 1. The Rule of Immutability
In React, you **cannot** change an existing array. You must always create a **New Copy**.

**Incorrect (Wont work!):**
```javascript
tasks.push(newTask); // DON'T DO THIS
setTasks(tasks);
```

**Correct (The Spread Operator):**
```javascript
setTasks([...tasks, newTask]); // Create a new array with old items + new item
```

---

## 2. All Conditions & Array Methods

### Condition A: Adding to the List
We use the Spread Operator `[...]`.
- **Add to end**: `setTasks([...tasks, item])`
- **Add to start**: `setTasks([item, ...tasks])`
- **When to use**: To-Do lists, chats, history logs.

### Condition B: Removing an Item (`.filter`)
To delete, we create a new array that "filters out" the unwanted item.
```javascript
const removeTask = (id) => {
  setTasks(tasks.filter(t => t.id !== id));
};
```
**Condition**: Keep everything where ID is NOT equal to the one we want to delete.

### Condition C: Updating an Item (`.map`)
To change one item (like marking it "Done"), we loop through and replace just that one.
```javascript
setTasks(tasks.map(t => 
  t.id === id ? { ...t, completed: !t.completed } : t
));
```
**Condition**: If ID matches, return a modified copy. Otherwise, return the original item.

### Condition D: The `key` Property
When you use `.map()`, React requires a unique `key`.
- **Good**: `id: Date.now()` (Unique).
- **Bad**: `index` (Can cause bugs if you reorder the list).

---

## 3. How it works (Simple Language)
1. You type a task and press "Add".
2. We create a "New Array" by copying the old one and sticking the new task on the end.
3. React sees the new array and refreshes the list on the screen.
4. When you click "Done", we scan the array, flip a switch on the item you clicked, and tell React to refresh again.

**Analogy:** Imagine a shopping list on a whiteboard.
- **Normal JS**: You erase one line and write something new in its place.
- **React**: You take a photo of the old list, copy everything by hand onto a **brand new** whiteboard, make your change, and then replace the old board with the new one. This ensures React knows exactly what changed and when!
