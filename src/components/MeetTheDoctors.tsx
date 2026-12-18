import { team } from "../constants/MeetTheDoctorsConstants"
import underwaterBlurImage from "../assets/sea_background.png"
import "../styles/MeetTheDoctors.css"

export default function MeetTheDoctors() {
    return (
        <div className="meet-div">
            <img className="meet-background" src={underwaterBlurImage} />
            <div className="container">
                <h1 className="meet-heading" id="meet">MEET OUR TEAM</h1>
                <div className="member-section">
                    {team.map((member) => 
                    (
                        <div className="member-card">
                            <img className="member-image" src={member.image} />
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