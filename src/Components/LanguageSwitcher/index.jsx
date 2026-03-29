import { useContext } from "react";
import { LanguageContext } from "../../assets/Context/LanguageContext";

function LanguageSwitcher() {
  const { toggleLanguage } = useContext(LanguageContext);
  return <button onClick={toggleLanguage}>Switch Language</button>;
}
export default LanguageSwitcher;
