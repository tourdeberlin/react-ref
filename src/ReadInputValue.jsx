import { useRef } from "react";

export function Task03_ReadInputValue() {
  const inputRef = useRef(null);

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>
      <input ref={inputRef} placeholder="Введи текст" />
      <button onClick={() => console.log(inputRef.current.value)}>
        Считать значение
      </button>
    </div>
  );
}
