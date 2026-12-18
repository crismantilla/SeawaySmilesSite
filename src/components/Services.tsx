import { services } from "../constants/ServiceConstants"
import "../styles/Services.css"

const servicesRowOne = services.slice(0,4)
const servicesRowTwo = services.slice(4)
export default function Services() {
  return (
    <div className="service-div" id="services">
      <p className="services-header">SER<span className="services-header-accent">VICES</span></p>
      <div className="service-list">
        {servicesRowOne.map(servicesNameDisplay)}
      </div>
      <div className="service-list">
        {servicesRowTwo.map(servicesNameDisplay)}
      </div>
    </div>
  )
}

function servicesNameDisplay(service) {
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