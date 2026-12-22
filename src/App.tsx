import { useEffect, useState } from "react";
import Navbar from "./components/Navbar"
import Carousel from "./components/Carousel";
import Services from "./components/Services";
import MeetTheDoctors from "./components/MeetTheDoctors";
import Insurance from "./components/Insurance";
import Contact from "./components/Contact";

export default function App() {
  const [activeSectionid, setActiveSectionId] = useState<string>("");
  
  // Section detection (for navbar)
  useEffect(() => {
    const sectionIds = ["home", "about", "services", "meet", "financing", "testimonial", "contact"];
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
    <div>
      <Navbar activeSectionId={activeSectionid}/>
      <Carousel />
      <Services />
      <MeetTheDoctors />
      <Insurance />
      <Contact />
    </div>
  )
}