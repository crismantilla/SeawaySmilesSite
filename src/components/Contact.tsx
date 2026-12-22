import { contacts as contacts_english, contactsSpanish as contacts_spanish } from "../constants/ContactConstants"
import facebookIcon from "../assets/icons/facebookIcon.png"
import instagramIcon from "../assets/icons/instagramIcon.png"
import "../styles/Contact.css"
import privacy from "../assets/3. English Notice of Privacy Pratices  - 2026.pdf"
import privacySpanish from "../assets/4. Spanish English Notice of Privacy Pratices  - 2026.pdf"
import { useLanguage } from "../LanguageContext"

const contacts = {
    english: contacts_english,
    spanish: contacts_spanish,
}
export default function Contact() {
    const { language } = useLanguage()
    const localizedContacts = language === "english" ? contacts.english : contacts.spanish

    return (
        <div className="contact-div" id="contact">
            <div className="contact-dividing-line" />
            <div className="contact-container">
                <div className="map-container">
                    <iframe className="map" src={`https://www.google.com/maps/embed/v1/place?q=5100%20S%20Dixie%20Hwy%2C%20suite%202%2C%20West%20Palm%20Beach%2C%20FL%2033405%2C%20US&key=${import.meta.env.VITE_MAPS_KEY}`}></iframe>
                    <div className="address-container">
                        <p className="address">5100 S Dixie Hwy, suite 2, West Palm Beach, FL 33405, US</p>
                    </div>
                </div>
                <div className="contacts-container">
                    <div className="contact-card-div">
                            <p className="contact-header">{language === "english" ? "CONTACT US" : "CONTÁCTENOS"}</p>
                            <div className="dividing-line" />
                            <div className="contacts">
                                {localizedContacts.map((contact) => (
                                    <div className="contact-card" key={contact.text}>
                                        <img className="contact-icon" src={contact.image}/>
                                        <p className="contact-text">{contact.text}</p>
                                    </div>
                                ))}
                            </div>
                    </div>
                    <div className="contact-bottom-right-div">
                        <div className="contact-bottom-text">
                            <p className="contact-bottom-text">{language === "english" ? "Copyright @ SeawaySmiles. All Rights Reserved." : "Copyright @ SeawaySmiles. Todos los derechos reservados."}</p>
                            <a href={language === "english" ? privacy : privacySpanish}>
                            <p className="contact-bottom-text">{language === "english" ? "Privacy Policy |" : "Aviso de privacidad |"}</p>
                            </a>
                        </div>
                        <div className="social-links">
                            <a href="https://youtube.com">
                                <img src={facebookIcon}/>
                            </a>
                            <a href="https://youtube.com">
                                <img src={instagramIcon}/>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}