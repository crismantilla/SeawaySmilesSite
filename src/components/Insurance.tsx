import { insurances } from "../constants/InsuranceConstants"
import insuranceShieldBackground from "../assets/icons/insuranceShieldBackgroundPng.png"
import insuranceShield from "../assets/icons/insuranceShieldPng.png"
import "../styles/Insurance.css"
export default function Insurance() {
    
    return (
        <div className="insurance-div" id="insurance">
            <p className="header">INSU<span className="header-accent">RANCE</span></p>
            <div className="insurance-cards">
            {insurances.map((insurance) => 
            { 
            const insuranceAccentIndex = insurance.title.indexOf("\r")
            return (
                <div className="insurance-card">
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