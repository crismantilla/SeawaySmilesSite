import { team as team_english, teamSpanish as team_spanish } from "../constants/MeetTheDoctorsConstants"
import underwaterBlurImage from "../assets/sea_background.png"
import seaTurtleImage from "../assets/seaturtle.png"
import "../styles/MeetTheDoctors.css"
import { useLanguage } from "../LanguageContext"

const team = {
    english: team_english,
    spanish: team_spanish,
}
export default function MeetTheDoctors() {
    const { language } = useLanguage()
    const localizedTeam = language === "english" ? team.english : team.spanish

    return (
        <div className="meet-div" id="meet">
            <img className="meet-background" src={underwaterBlurImage} alt="" />
            <img className="meet-sea-turtle" src={seaTurtleImage} alt="" />
            <div className="container">
                <h1 className="meet-heading">{language === "english" ? "MEET OUR TEAM" : "CONOZCA A NUESTRO EQUIPO"}</h1>
                <div className="member-section">
                    {localizedTeam.map((member) =>
                    (
                        <div className="member-card" key={member.title}>
                            <img className="member-image" src={member.image} alt={member.title} />
                            <p className="member-title">{member.title}</p>
                            <p className="member-description">{member.description}</p>
                        </div>
                    )
                    )}
                </div>
            </div>
        </div>
    )
}