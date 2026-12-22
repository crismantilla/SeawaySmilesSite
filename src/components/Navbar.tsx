import "../styles/Navbar.css"
import logo from "../assets/icons/seaturtle_icon.png"
import { createContext, useContext } from "react"
import { useLanguage } from "../LanguageContext"

const navbarButtons: Record<"english" | "spanish", NavbarButtonProps[]> = {
    english: [
        {text:"HOME", href:"#home"},
        {text:"SERVICES", href:"#services"},
        {text:"MEET THE DOCTOR'S", href:"#meet"},
        {text:"INSURANCE", href:"#insurance"},
        {text:"CONTACT", href:"#contact"},
    ],
    spanish: [
        {text:"INICIO", href:"#home"},
        {text:"SERVICIOS", href:"#services"},
        {text:"CONOZCA AL EQUIPO", href:"#meet"},
        {text:"SEGUROS", href:"#insurance"},
        {text:"CONTACTO", href:"#contact"},
    ],
}


const ActiveSectionContext = createContext<string>("");
interface NavbarProps {
    activeSectionId: string
}

export default function Navbar({activeSectionId}: NavbarProps) {
    const { language, setLanguage } = useLanguage()

    return (
        <div className="navbar">
            <div className="navbar-left">
                <img src={logo} className="navbar-icon" alt="Seaway Smiles"/>
                <div className="language-toggle" role="group" aria-label="Select language">
                    <button
                        className={`language-button${language === "english" ? " language-button-active" : ""}`}
                        type="button"
                        aria-pressed={language === "english"}
                        onClick={() => setLanguage("english")}
                    >
                        English
                    </button>
                    <span className="language-divider" aria-hidden="true">|</span>
                    <button
                        className={`language-button${language === "spanish" ? " language-button-active" : ""}`}
                        type="button"
                        aria-pressed={language === "spanish"}
                        onClick={() => setLanguage("spanish")}
                    >
                        Español
                    </button>
                </div>
            </div>
            <div className="navbar-buttons-container">
                <ActiveSectionContext.Provider value={activeSectionId}>
                    {navbarButtons[language].map((navbarButton) => (
                        <NavbarButton key={navbarButton.href} text={navbarButton.text} href={navbarButton.href}/>
                    ))}
                </ActiveSectionContext.Provider>
            </div>
        </div>
    )
}




interface NavbarButtonProps {
    text: string,
    href: string
}
function NavbarButton({text,href} : NavbarButtonProps) {
    const activeId = useContext(ActiveSectionContext)
    const isActive = href.startsWith("#") ? "#"+activeId === href : window.location.pathname === href;
    // TODO: Whenever routing to other pages is made, change the check to be related to that router library,
    //  as window.location.pathname will not work for client-side routing.
    return (
        <>
            <a className="navbar-button" href={href}>
                {text}
                {isActive && 
                <div className="navbar-button-active"/>
                }
            </a>
        </>
    )
}