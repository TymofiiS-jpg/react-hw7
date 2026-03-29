import "./App.css";
import LanguageSwitcher from "./Components/LanguageSwitcher";
import TextLanguage from "./Components/Text";

function App() {
  return (
    <div className="App">
      <TextLanguage />
      <LanguageSwitcher />
    </div>
  );
}

export default App;
