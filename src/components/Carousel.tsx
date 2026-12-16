import { useEffect, useState } from "react"
import "../styles/Carousel/Carousel.css"
import "../styles/Carousel/CarouselSlide1.css"
import "../styles/Carousel/CarouselSlide2.css"
import "../styles/Carousel/CarouselSlide3.css"
import whiteTurtleLogoTooth from "../assets/icons/seaturtle_icon_white_tooth.png"
import seaTurtleBeach from "../assets/seaturtle_beach.png"
import patient from "../assets/people/patient.png"
import childPatient from "../assets/people/child.png"
import seaTurtleLogo from "../assets/icons/seaturtle_icon.png"
import { slide1Paragraph } from "../constants/CarouselConstants.tsx"


const carouselSlideCount = 3

export default function Carousel() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % carouselSlideCount)
    }, 30000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="carousel" id="home">
      <div className="carousel-track" style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
        <div className="carousel-slide">
          <img className="carousel-image" src={seaTurtleBeach} alt="Sea turtle at a beach" />
          <div className="slide1-text-container">
                <p className="slide1-header">WELCOME!</p>
                <p className="slide1-text">{slide1Paragraph}</p>
          </div>
          <img className="slide1-logo" src={whiteTurtleLogoTooth} alt="" />
        </div>
        <div className="carousel-slide">
          <img className="carousel-image" src={childPatient} alt="" />
          <p className="slide2-text">
            WE TREAT PEDIATRIC PATIENTS <br />
            AND ACCEPT 
            MEDICAID
          </p>
        </div>
        <div className="carousel-slide">
          <img className="carousel-image" src={patient} alt="" />
          <img className="slide3-logo" src={seaTurtleLogo}/>
        </div>
      </div>
      <div className="carousel-dots">
        {Array.from({ length: carouselSlideCount }, (_, index) => (
            <button
                key={index}
                className={activeSlide === index ? 'carousel-dot carousel-dot-active' : 'carousel-dot'}
                type="button"
                aria-label={`Show slide ${index + 1}`}
                aria-pressed={activeSlide === index}
                onClick={() => setActiveSlide(index)}
            />
        ))}
      </div>
    </div>
  )
}


