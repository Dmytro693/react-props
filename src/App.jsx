import "./App.css";
import Main from "./components/Main/Main";
import cardsData from "./data";

function App() {
  return (
    <div className="app">
      <Main cards={cardsData} />
    </div>
  );
}

export default App;