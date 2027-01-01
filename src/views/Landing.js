import React from "react";
import {
  Lightbulb,
  Settings2,
  Gauge,
  Factory,
  Ruler,
  ShieldCheck,
  Landmark,
  Download,
  MapPin,
  Phone,
  Mail,
  Clock,
  Wind,
} from "lucide-react";
import Header from "components/Navbars/CustomNavbar";
import Footer from "components/Footers/Footer";
import ImageCarousel from "components/Carousel/Carousel";
import Products from "components/Products/Products";
import ServiceTabs from "components/Accordion/Accordion";
import Gallery from "components/Gallery/Gallery";
import Customer from "components/Customers/Customer";
import ContactForm from "components/ContactForm/ContactForm";
import DuctingSimulator from "components/Simulator/DuctingSimulator";
import { Container, SectionHeader, Button } from "components/UI";
import { company } from "data/company";
import about from "assets/img/about.jpg";
import operational from "assets/img/profile-visi-misi2.jpg";
import "assets/styles/home.css";

const values = [
  {
    title: "Innovation",
    icon: Lightbulb,
    text: "Kami selalu berada di garis depan perubahan, menciptakan solusi baru yang mengubah tantangan menjadi peluang.",
  },
  {
    title: "Optimization",
    icon: Settings2,
    text: "Dengan keahlian dan dedikasi, kami menghadirkan solusi terbaik dalam setiap tantangan, memastikan hasil yang optimal bagi setiap proyek.",
  },
  {
    title: "Efficiency",
    icon: Gauge,
    text: "Kami memaksimalkan hasil dengan mengelola sumber daya secara cerdas, menghadirkan nilai tertinggi bagi klien tanpa kompromi pada kualitas.",
  },
];
const pillars = [
  {
    title: "Production",
    icon: Factory,
    text: "Kami hanya menyediakan produk premium melalui proses penjaminan mutu, percepatan inovasi, teknologi modern dan sumber daya manusia yang unggul.",
  },
  {
    title: "Engineering",
    icon: Ruler,
    text: "Tim kreatif yang mengubah kebutuhan pelanggan kami menjadi produk dengan spesifikasi sempurna, konstruksi presisi, ekonomis, dan fungsi keselamatan.",
  },
  {
    title: "HSE",
    subtitle: "Health, Safety, and Environment",
    icon: ShieldCheck,
    text: "Komitmen untuk mencapai nol bahaya bagi karyawan, lingkungan dan properti untuk praktik kesehatan, keselamatan, dan lingkungan kerja yang efektif dan ditingkatkan di setiap aktivitas.",
  },
  {
    title: "Financial",
    icon: Landmark,
    text: "Menjalankan aktivitas keuangan Perusahaan dengan integritas, akurasi dan keberlanjutan, menjaga aset keuangan, menetapkan kebijakan dan prosedur akuntansi serta memberikan layanan terbaik kepada perusahaan dan pelanggan.",
  },
];
const metrics = [
  ["123+", "Total Projects"],
  ["30+", "Location Coverage"],
  ["43+", "Total Clients"],
  ["34+", "Products Sold"],
];
export default function Landing() {
  return (
    <>
      <Header />
      <main id="main-content">
        <ImageCarousel />
        <section className="values-strip" aria-label="Nilai inti perusahaan">
          <Container>
            <div className="values-grid">
              {values.map((value, index) => (
                <article key={value.title}>
                  <div className="value-top">
                    <span className="number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <value.icon
                      size={22}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                  <h2>{value.title}</h2>
                  <p>{value.text}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
        <section
          className="section surface-muted"
          id="about"
          aria-labelledby="about-title"
        >
          <Container className="about-grid">
            <div className="about-copy">
              <SectionHeader
                number="01"
                eyebrow="Tentang TKJ"
                id="about-title"
                title="Keahlian nyata. Solusi yang dapat diandalkan."
              />
              <p>
                PT. Tanjung Karya Jaya bergerak di bidang produksi ducting dan
                desain tata udara. Kami merupakan tangan pertama dalam pembuatan
                ducting PU, BJLS, Spiral, dan Round, dengan pengalaman proyek di
                Jabodetabek dan luar Jabodetabek sejak 2019.
              </p>
              <p>
                Didukung tenaga berpengalaman dan material berkualitas, kami
                juga menyediakan jasa konsultan arsitektur serta kontraktor
                Mechanical dan Electrical. Kami terus berinovasi untuk menjadi
                mitra yang dapat diandalkan.
              </p>
              <div className="about-facts">
                <div>
                  <strong className="number">2019</strong>
                  <span>Tahun berdiri</span>
                </div>
                <div>
                  <strong>Manufaktur</strong>
                  <span>Produksi ducting tangan pertama</span>
                </div>
              </div>
              <div className="button-row">
                <Button href={company.profilePDF} download variant="dark">
                  <Download aria-hidden="true" />
                  Unduh Profil PDF
                </Button>
                <Button to="/profile" variant="link">
                  Selengkapnya
                </Button>
              </div>
              <span className="file-note">
                Company Profile · PDF · 39,4 MiB
              </span>
            </div>
            <figure className="about-visual">
              <img
                src={about}
                alt="Tim TKJ mengerjakan instalasi ducting dan tata udara di lokasi proyek"
                loading="lazy"
                width="1280"
                height="960"
              />
              <figcaption>
                <Wind size={30} strokeWidth={1.4} aria-hidden="true" />
                <div>
                  <span>KOMITMEN KAMI</span>
                  <h3>
                    Inovasi untuk
                    <br />
                    Lingkungan Optimal.
                  </h3>
                </div>
              </figcaption>
            </figure>
          </Container>
        </section>
        <section className="section" aria-labelledby="pillars-title">
          <Container className="pillars-layout">
            <div className="pillars-intro">
              <SectionHeader
                number="02"
                eyebrow="Pilar Operasional"
                id="pillars-title"
                title="Presisi di setiap tahap pekerjaan."
              />
              <figure className="pillars-photo">
                <img
                  src={operational}
                  alt="Pelaksanaan pekerjaan elektrikal di lokasi proyek"
                  loading="lazy"
                  width="1200"
                  height="1500"
                />
                <figcaption>Dari perencanaan hingga pelaksanaan.</figcaption>
              </figure>
            </div>
            <div className="pillars-grid">
              {pillars.map((pillar, index) => (
                <article key={pillar.title}>
                  <div className="pillar-top">
                    <span className="number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <pillar.icon
                      size={28}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <h3>{pillar.title}</h3>
                  {pillar.subtitle && (
                    <span className="pillar-subtitle">{pillar.subtitle}</span>
                  )}
                  <p>{pillar.text}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
        <section
          className="section surface-muted"
          id="services"
          aria-labelledby="services-title"
        >
          <Container>
            <SectionHeader
              number="03"
              eyebrow="Layanan Kami"
              id="services-title"
              title="Keahlian yang saling terhubung."
              description="Delapan bidang layanan untuk kebutuhan bangunan, industri, dan infrastruktur telekomunikasi Anda."
            />
            <ServiceTabs />
          </Container>
        </section>
        <Products />
        <section
          className="section gallery-section"
          id="gallery"
          aria-labelledby="gallery-title"
        >
          <Container>
            <SectionHeader
              number="05"
              eyebrow="Proyek & Dokumentasi"
              id="gallery-title"
              title="Keahlian yang terlihat di lapangan."
              description="Telusuri dokumentasi pekerjaan HVAC, MEP, dan telekomunikasi pada berbagai lingkungan industri."
            />
            <Gallery />
            <DuctingSimulator />
          </Container>
        </section>
        <section
          className="section client-section"
          aria-labelledby="clients-title"
        >
          <Container>
            <SectionHeader
              number="06"
              eyebrow="Klien Kami"
              id="clients-title"
              title="Bertumbuh bersama kepercayaan."
              description="Telah menyelesaikan proyek di beberapa perusahaan, termasuk perusahaan besar dan berbagai industri."
            />
            <Customer />
            <div className="performance-band surface-dark">
              <span className="eyebrow">Performance Index</span>
              <div className="performance-grid">
                {metrics.map(([value, label]) => (
                  <div key={label}>
                    <strong className="number">{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
        <section
          className="section contact-section surface-muted"
          id="contact"
          aria-labelledby="contact-title"
        >
          <Container>
            <div className="contact-grid">
              <div className="contact-copy">
                <SectionHeader
                  number="07"
                  eyebrow="Hubungi Kami"
                  id="contact-title"
                  title="Proyek Anda dimulai dari percakapan."
                  description="Diskusikan kebutuhan ducting, HVAC, MEP, maupun telekomunikasi bersama tim PT. Tanjung Karya Jaya."
                />
                <div className="contact-detail">
                  <MapPin size={21} aria-hidden="true" />
                  <div>
                    <h3>Kantor Bekasi</h3>
                    <address>{company.address}</address>
                  </div>
                </div>
                <div className="contact-detail">
                  <Phone size={21} aria-hidden="true" />
                  <div>
                    <h3>Telepon & WhatsApp</h3>
                    <a href={company.phoneHref} className="number">
                      {company.phone}
                    </a>
                    <a className="contact-inline-link" href={company.whatsapp}>
                      Hubungi melalui WhatsApp
                    </a>
                  </div>
                </div>
                <div className="contact-detail">
                  <Mail size={21} aria-hidden="true" />
                  <div>
                    <h3>Email</h3>
                    {company.emails.map((email) => (
                      <a key={email} href={"mailto:" + email}>
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="contact-detail">
                  <Clock size={21} aria-hidden="true" />
                  <div>
                    <h3>Jam Operasional</h3>
                    {company.hours.map((hour) => (
                      <p key={hour.days}>
                        {hour.days}: <span className="number">{hour.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <ContactForm />
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
