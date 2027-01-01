import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  MapPin,
  Download,
} from "lucide-react";
import { Button, Container } from "components/UI";
import { company } from "data/company";
import image1 from "assets/img/carousel1.jpg";
import image2 from "assets/img/carousel2.jpg";
import image3 from "assets/img/carousel3.jpg";
const slides = [
  {
    src: image1,
    label: "Fabrikasi & instalasi ducting",
    alt: "Jaringan ducting pada area produksi industri",
  },
  {
    src: image2,
    label: "Sistem tata udara industri",
    alt: "Instalasi sistem tata udara dan AHU",
  },
  {
    src: image3,
    label: "Solusi HVAC terintegrasi",
    alt: "Pekerjaan HVAC dan saluran udara di lokasi proyek",
  },
];
export default function ImageCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      if (media.matches) setPaused(true);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(
      () => setIndex((value) => (value + 1) % slides.length),
      5000,
    );
    return () => clearInterval(timer);
  }, [paused]);
  const move = (value) => {
    setIndex((value + slides.length) % slides.length);
    setPaused(true);
  };
  return (
    <section
      id="home"
      className="hero surface-dark"
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
    >
      <div className="hero-images">
        {slides.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            aria-hidden={index !== i}
            className={index === i ? "is-visible" : ""}
            loading={i === 0 ? "eager" : "lazy"}
            fetchpriority={i === 0 ? "high" : "auto"}
            width="1600"
            height="900"
          />
        ))}
      </div>
      <div className="hero-scrim" />
      <Container className="hero-content">
        <span className="eyebrow">
          Est. 2019 <span aria-hidden="true">/</span> Bekasi & Jabodetabek
        </span>
        <h1 id="hero-title">
          Kontraktor HVAC,
          <br />
          Mekanikal, Elektrikal,
          <br />
          Plumbing &<br className="hero-small-break" /> Telekomunikasi
          <span className="hero-period">.</span>
        </h1>
        <p>
          Dari manufaktur ducting hingga instalasi terintegrasi.
          <br className="desktop-break" /> Keahlian teknis untuk kenyamanan dan
          efisiensi industri Anda.
        </p>
        <div className="button-row">
          <Button to="/#contact">Diskusikan Proyek Anda</Button>
          <Button href={company.profilePDF} download variant="ghost">
            <Download aria-hidden="true" />
            Unduh Profil Perusahaan
          </Button>
        </div>
        <div className="hero-specialty">
          <span>MANUFAKTUR DUCTING</span>
          <strong>
            PU <i>/</i> BJLS <i>/</i> Spiral <i>/</i> Round <i>/</i> Square
          </strong>
        </div>
      </Container>
      <Container className="hero-bottom">
        <div className="hero-location">
          <MapPin size={15} aria-hidden="true" />
          <span>Bekasi, Indonesia</span>
        </div>
        <div className="hero-slide-label">{slides[index].label}</div>
        <div className="hero-controls" aria-label="Kontrol foto proyek">
          <button
            onClick={() => move(index - 1)}
            aria-label="Foto hero sebelumnya"
          >
            <ChevronLeft size={18} />
          </button>
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              onClick={() => move(i)}
              className={"slide-number " + (i === index ? "is-active" : "")}
              aria-label={"Tampilkan foto hero " + (i + 1)}
              aria-pressed={i === index}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
          <button
            onClick={() => move(index + 1)}
            aria-label="Foto hero berikutnya"
          >
            <ChevronRight size={18} />
          </button>
          <button
            onClick={() => setPaused(!paused)}
            aria-label={
              paused
                ? "Putar pergantian foto otomatis"
                : "Jeda pergantian foto otomatis"
            }
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </Container>
    </section>
  );
}
