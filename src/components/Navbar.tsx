import "../styles/Navbar.css"
import logo from "../assets/icons/seaturtle_icon.png"
import { createContext, useContext } from "react"

const navbarButtons: NavbarButtonProps[] = [
    {text:"HOME", href:"#home"},
    //{text:"ABOUT US", href:"#about"},
    {text:"SERVICES", href:"#services"},
    {text:"MEET THE DOCTOR'S", href:"#meet"},
    //{text:"FINANCING", href:"#financing"},
    //{text:"TESTIMONIAL", href:"#testimonial"},
    {text:"INSURANCE", href:"#insurance"},
    {text:"CONTACT", href:"#contact"},
]


const ActiveSectionContext = createContext<string>("");
interface NavbarProps {
    activeSectionId: string
}

export default function Navbar({activeSectionId}: NavbarProps) {
    return (
        <div className="navbar">
            <img src={logo} className="navbar-icon"/>
            <div className="navbar-buttons-container">
                <ActiveSectionContext.Provider value={activeSectionId}>
                    {navbarButtons.map((navbarButton) => (
                        <NavbarButton text={navbarButton.text} href={navbarButton.href}/>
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