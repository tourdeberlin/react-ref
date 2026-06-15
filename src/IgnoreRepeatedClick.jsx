import { useRef } from "react";

export function Task08_IgnoreRepeatedClick() {
  const buttonRef = useRef(null);
  const handleClick = () => {
    console.log("Клик обработан");
    buttonRef.current.disabled = true;

  };

  return <button ref={buttonRef} onClick={handleClick}>Нажми меня</button>;
}
