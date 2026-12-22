import { insurances as insurances_english, insurancesSpanish as insurances_spanish } from "../constants/InsuranceConstants"
import insuranceShieldBackground from "../assets/icons/insuranceShieldBackgroundPng.png"
import insuranceShield from "../assets/icons/insuranceShieldPng.png"
import "../styles/Insurance.css"
import { useLanguage } from "../LanguageContext"

const insurances = {
    english: insurances_english,
    spanish: insurances_spanish,
}

export default function Insurance() {
    const { language } = useLanguage()
    const localizedInsurances = language === "english" ? insurances.english : insurances.spanish
    
    return (
        <div className="insurance-div" id="insurance">
            <p className="header">{language === "english" ? <>INSU<span className="header-accent">RANCE</span></> : <>SEGU<span className="header-accent">ROS</span></>}</p>
            <div className="insurance-cards">
            {localizedInsurances.map((insurance) =>
            { 
            const insuranceAccentIndex = insurance.title.indexOf("\r")
            return (
                <div className="insurance-card" key={insurance.title}>
                    <div className="insurance-shield-background" style={{ backgroundImage: `url(${insuranceShieldBackground})` }}>
                        <img className="insurance-shield" src={insuranceShield} alt="" />
                    </div>
                    <div className="insurance-text-div">
                        <p className="insurance-title">{insurance.title.slice(0,insuranceAccentIndex)}<span className="insurance-title-accent">{insurance.title.slice(insuranceAccentIndex)}</span></p>
                        <p className="insurance-description">{insurance.description}</p>
                    </div>
                </div>
            )})}
            </div>
        </div>
    )
}