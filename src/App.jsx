import "./App.css";
import { Task01_FocusInput } from "./FocusInput";
import { Task08_IgnoreRepeatedClick } from "./IgnoreRepeatedClick";
import { Task03_ReadInputValue } from "./ReadInputValue";
import { Task02_ScrollToBlock } from "./ScrollToBlock";

function App() {
  return (
    <>
      <h2>Task 1</h2>
      <Task01_FocusInput />
      <h2>Task 2</h2>
      <Task02_ScrollToBlock />
      <h2>Task 3</h2>
      <Task03_ReadInputValue />
      <h2>Task 4</h2>
      <Task08_IgnoreRepeatedClick />
    </>
  );
}

export default App;
