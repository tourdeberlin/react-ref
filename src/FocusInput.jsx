import { useRef } from "react";

export function Task01_FocusInput() {
  const inputRef = useRef(null);
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>
      <input placeholder="Поле ввода" ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>
        Сфокусироваться на поле
      </button>
    </div>
  );
}
