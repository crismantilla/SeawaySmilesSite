import { services as services_english, servicesSpanish as services_spanish } from "../constants/ServiceConstants"
import "../styles/Services.css"
import { useLanguage } from "../LanguageContext"

type Services = {
  english: Service,
  spanish: Service
}

const services = {
  english: services_english,
  spanish: services_spanish,
}

type Service = typeof services_english[number]

export default function Services() {
  const { language } = useLanguage()
  const localizedServices = language === "english" ? services.english : services.spanish
  const servicesRowOne = localizedServices.slice(0, 4)
  const servicesRowTwo = localizedServices.slice(4)

  return (
    <div className="service-div" id="services">
      <p className="services-header">{language === "english" ? <>SER<span className="services-header-accent">VICES</span></> : <>SERVI<span className="services-header-accent">CIOS</span></>}</p>
      <div className="service-list">
        {servicesRowOne.map(servicesNameDisplay)}
      </div>
      <div className="service-list">
        {servicesRowTwo.map(servicesNameDisplay)}
      </div>
    </div>
  )
}

function servicesNameDisplay(service: Service) {
  if (service.name.includes("\n")) return (
    <div className="service-card" key={service.name}>
      <img className="service-icon" src={service.image} alt="" />
      <p className="service-name">{service.name.slice(0,service.name.indexOf("\n"))}</p>
      <p className={service.name.includes("\r") ? "service-name-accent" : "service-name"}>{service.name.slice(service.name.indexOf("\n"))}</p>
      <p className="service-description">{service.description}</p>
      </div>
  )
  else return (
    <div className="service-card" key={service.name}>
      <img className="service-icon" src={service.image} alt="" />
      <p className="service-name">{service.name}</p>
      <p className="service-description">{service.description}</p>
    </div>
  )
}