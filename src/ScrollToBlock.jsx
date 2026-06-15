import { useRef } from "react";

export function Task02_ScrollToBlock() {
  const targetRef = useRef(null);

  function handleClick() {
    targetRef.current.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <button onClick={handleClick}>Прокрутить к цели</button>

      <div style={{ height: 400, border: "1px dashed #ccc" }}>Контент</div>

      <div style={{ height: 400, border: "1px dashed #ccc" }}>Контент</div>

      <div ref={targetRef} style={{ padding: 24, border: "2px solid black" }}>
        Цель
      </div>
    </div>
  );
}
