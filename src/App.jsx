import AdvancedTodo from "./Tasks/Task-A";
import CharacterCounter from "./Tasks/Task-B";
import ParentComponent from "./Tasks/Task-C/Parent-component";
import FakeSearch from "./Tasks/Task-D";
import "./App.css";

function App() {
  return (
    <>
      <AdvancedTodo />
      <CharacterCounter />
      <ParentComponent />
      <FakeSearch />
    </>
  );
}

export default App;
