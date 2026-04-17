// B6 · P2 — To-Do List with useReducer (add / delete / toggle / clear)
// Concept: useReducer shines when multiple actions affect the same state.
// All logic lives in the reducer — the component just dispatches actions.
// Compare this to B2-P7 which used useState — notice how much cleaner this is.

import { useReducer, useState } from "react";

function todoReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, { id: Date.now(), text: action.payload, done: false }];
    case "TOGGLE":
      return state.map((t) =>
        t.id === action.payload ? { ...t, done: !t.done } : t,
      );
    case "DELETE":
      return state.filter((t) => t.id !== action.payload);
    case "CLEAR_DONE":
      return state.filter((t) => !t.done);
    case "CLEAR_ALL":
      return [];
    default:
      return state;
  }
}

const initialTodos = [
  { id: 1, text: "Learn useReducer", done: true },
  { id: 2, text: "Build a todo list", done: false },
  { id: 3, text: "Understand actions", done: false },
];

export default function TodoReducer() {
  const [todos, dispatch] = useReducer(todoReducer, initialTodos);
  const [input, setInput] = useState("");

  const add = () => {
    if (!input.trim()) return;
    dispatch({ type: "ADD", payload: input.trim() });
    setInput("");
  };

  const done = todos.filter((t) => t.done).length;
  const total = todos.length;

  const s = {
    page: {
      fontFamily: "monospace",
      maxWidth: 480,
      margin: "40px auto",
      padding: "0 24px",
      color: "#111",
    },
    tag: { fontSize: 12, color: "#aaa", marginBottom: 16 },
    inputRow: { display: "flex", gap: 8, marginBottom: 14 },
    input: {
      flex: 1,
      padding: "9px 12px",
      fontSize: 14,
      border: "1px solid #ddd",
      borderRadius: 6,
      outline: "none",
      fontFamily: "monospace",
    },
    addBtn: {
      padding: "9px 18px",
      fontSize: 13,
      border: "none",
      borderRadius: 6,
      background: "#111",
      color: "#fff",
      cursor: "pointer",
    },
    item: (done) => ({
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 0",
      borderBottom: "1px solid #f5f5f5",
    }),
    check: (done) => ({
      width: 18,
      height: 18,
      borderRadius: 4,
      border: "1.5px solid",
      borderColor: done ? "#2a9d8f" : "#ddd",
      background: done ? "#2a9d8f" : "transparent",
      cursor: "pointer",
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 10,
      color: "#fff",
    }),
    text: (done) => ({
      flex: 1,
      fontSize: 14,
      textDecoration: done ? "line-through" : "none",
      color: done ? "#bbb" : "#111",
    }),
    del: {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "#ddd",
      fontSize: 16,
    },
    footer: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 12,
    },
    stats: { fontSize: 12, color: "#aaa" },
    acts: { display: "flex", gap: 8 },
    actBtn: {
      fontSize: 11,
      padding: "4px 10px",
      borderRadius: 4,
      border: "1px solid #eee",
      background: "#fff",
      cursor: "pointer",
      color: "#888",
    },
  };

  return (
    <div style={s.page}>
      <p style={s.tag}>Todo with useReducer()</p>

      <div style={s.inputRow}>
        <input
          style={s.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="Add a task..."
        />
        <button style={s.addBtn} onClick={add}>
          Add
        </button>
      </div>

      {todos.map((t) => (
        <div key={t.id} style={s.item(t.done)}>
          <div
            style={s.check(t.done)}
            onClick={() => dispatch({ type: "TOGGLE", payload: t.id })}
          >
            {t.done && "✓"}
          </div>
          <span style={s.text(t.done)}>{t.text}</span>
          <button
            style={s.del}
            onClick={() => dispatch({ type: "DELETE", payload: t.id })}
          >
            ×
          </button>
        </div>
      ))}

      <div style={s.footer}>
        <span style={s.stats}>
          {done}/{total} done
        </span>
        <div style={s.acts}>
          <button
            style={s.actBtn}
            onClick={() => dispatch({ type: "CLEAR_DONE" })}
          >
            Clear done
          </button>
          <button
            style={s.actBtn}
            onClick={() => dispatch({ type: "CLEAR_ALL" })}
          >
            Clear all
          </button>
        </div>
      </div>
    </div>
  );
}
