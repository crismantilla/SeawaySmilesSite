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
import { slide1Paragraph as slide1Paragraph_english, slide1ParagraphSpanish as slide1Paragraph_spanish } from "../constants/CarouselConstants.tsx"
import { useLanguage } from "../LanguageContext"

const slide1Paragraph = {
  english: slide1Paragraph_english,
  spanish: slide1Paragraph_spanish,
}

const carouselSlideCount = 3

export default function Carousel() {
  const [activeSlide, setActiveSlide] = useState(0)
  const { language } = useLanguage()
  const localizedSlide1Paragraph = language === "english" ? slide1Paragraph.english : slide1Paragraph.spanish

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % carouselSlideCount)
    }, 10000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="carousel" id="home">
      <div className="carousel-track" style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
        <div className="carousel-slide">
          <img className="carousel-image" src={seaTurtleBeach} alt="Sea turtle at a beach" />
          <div className="slide1-text-container">
                <p className="slide1-header">{language === "english" ? "WELCOME!" : "¡BIENVENIDOS!"}</p>
                <p className="slide1-text">{localizedSlide1Paragraph}</p>
          </div>
          <img className="slide1-logo" src={whiteTurtleLogoTooth} alt="" />
        </div>
        <div className="carousel-slide">
          <img className="carousel-image" src={childPatient} alt="" />
          <p className="slide2-text">
            {language === "english" ? (
              <>WE TREAT PEDIATRIC PATIENTS <br />AND ACCEPT MEDICAID</>
            ) : (
              <>ATENDEMOS A PACIENTES PEDIÁTRICOS <br />Y ACEPTAMOS MEDICAID</>
            )}
          </p>
        </div>
        <div className="carousel-slide">
          <img className="carousel-image" src={patient} alt="" />
          <img className="slide3-logo" src={seaTurtleLogo} alt="" />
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


