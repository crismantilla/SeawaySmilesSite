import { useEffect, useState } from "react";
import LanguageContext, { type Language } from "./LanguageContext";
import Navbar from "./components/Navbar"
import Carousel from "./components/Carousel";
import Services from "./components/Services";
import MeetTheDoctors from "./components/MeetTheDoctors";
import Insurance from "./components/Insurance";
import Contact from "./components/Contact";
import blueSeperator from "./assets/blue_seperator.png"
import whiteSeperator from "./assets/white_seperator.png"
import "./styles/Fonts.css"

export default function App() {
  const [activeSectionid, setActiveSectionId] = useState<string>("");
  const [language, setLanguage] = useState<Language>(() => {
    const browserLanguage = typeof navigator === "undefined" ? "" : navigator.language.toLowerCase()
    return browserLanguage.startsWith("es") ? "spanish" : "english"
  });
  
  // Section detection (for navbar)
  useEffect(() => {
    const sectionIds = ["home", "about", "services", "meet", "financing", "testimonial", "insurance", "contact"];
    const sections = sectionIds.map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        });
      },
      // Triggers when a section enters the top 30% of the screen
      { rootMargin: "0px 0px -90% 0px" }
    );
    sections.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <div>
        <Navbar activeSectionId={activeSectionid}/>
        <Carousel />
        <div><img className="white-separator" src={whiteSeperator} alt="" /></div>
        <Services />
        <div ><img className="blue-separator" src={blueSeperator} alt="" /></div>
        <MeetTheDoctors />
        <Insurance />
        <Contact />
      </div>
    </LanguageContext.Provider>
  )
}