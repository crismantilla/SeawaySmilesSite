import "../styles/Navbar.css"
import logo from "../assets/icons/seaturtle_icon.png"
import { createContext, useContext, useState } from "react"

const navbarButtons: NavbarButtonData[] = [
    {text:"HOME", href:"#home"},
    {text:"ABOUT US", href:"#about"},
    {text:"SERVICES", href:"#services"},
    {text:"MEET THE DOCTOR'S", href:"#meet"},
    {text:"FINANCING", href:"#financing"},
    {text:"TESTIMONIAL", href:"#testimonial"},
    {text:"CONTACT", href:"#contact"},
]


const ActiveSectionContext = createContext<string>("");
interface NavbarProps {
    activeSectionId: string
}

export default function Navbar({activeSectionId}: NavbarProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <nav className="navbar" aria-label="Main navigation">
            <img src={logo} className="navbar-icon" alt="Seaway Smiles"/>
            <button
                className={`navbar-menu-toggle${isMenuOpen ? " is-open" : ""}`}
                type="button"
                aria-label={isMenuOpen ? "Close section menu" : "Open section menu"}
                aria-expanded={isMenuOpen}
                aria-controls="section-navigation"
                onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            >
                <span />
                <span />
                <span />
            </button>
            <div
                className={`navbar-buttons-container${isMenuOpen ? " is-open" : ""}`}
                id="section-navigation"
            >
                <ActiveSectionContext.Provider value={activeSectionId}>
                    {navbarButtons.map((navbarButton) => (
                        <NavbarButton
                            key={navbarButton.href}
                            text={navbarButton.text}
                            href={navbarButton.href}
                            onNavigate={() => setIsMenuOpen(false)}
                        />
                    ))}
                </ActiveSectionContext.Provider>
            </div>
        </nav>
    )
}




interface NavbarButtonData {
    text: string,
    href: string
}

interface NavbarButtonProps extends NavbarButtonData {
    onNavigate: () => void
}
function NavbarButton({text,href,onNavigate} : NavbarButtonProps) {
    const activeId = useContext(ActiveSectionContext)
    const isActive = href.startsWith("#") ? "#"+activeId === href : window.location.pathname === href;
    // TODO: Whenever routing to other pages is made, change the check to be related to that router library,
    //  as window.location.pathname will not work for client-side routing.
    return (
        <>
            <a className="navbar-button" href={href} onClick={onNavigate}>
                {text}
                {isActive && 
                <div className="navbar-button-active"/>
                }
            </a>
        </>
    )
}