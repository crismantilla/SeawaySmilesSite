import { contacts } from "../constants/ContactConstants"
import facebookIcon from "../assets/icons/facebookIcon.png"
import instagramIcon from "../assets/icons/instagramIcon.png"
import "../styles/Contact.css"
import privacy from "../assets/3. English Notice of Privacy Pratices  - 2026.pdf"

export default function Contact() {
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
                            <p className="contact-header">CONTACT US</p>
                            <div className="dividing-line" />
                            <div className="contacts">
                                {contacts.map((contact) => (
                                    <div className="contact-card">
                                        <img className="contact-icon" src={contact.image}/>
                                        <p className="contact-text">{contact.text}</p>
                                    </div>
                                ))}
                            </div>
                    </div>
                    <div className="contact-bottom-right-div">
                        <div className="contact-bottom-text">
                            <p className="contact-bottom-text">Copyright @ SeawaySmiles. All Rights Reserved.</p>
                            <a href={privacy}>
                            <p className="contact-bottom-text">Privacy Policy |</p>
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