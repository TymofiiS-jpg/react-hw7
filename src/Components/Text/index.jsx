import { useContext } from "react";
import { LanguageContext } from "../../assets/Context/LanguageContext";

function TextLanguage() {
  const { language } = useContext(LanguageContext);
  return <h1>{language === "ru" ? "Привет Мир!" : "Hello world!"}</h1>;
}
export default TextLanguage;
