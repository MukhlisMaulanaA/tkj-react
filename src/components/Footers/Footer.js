import React from "react";
import { Link } from "react-router-dom";
import { Download, MessageSquare, Phone } from "lucide-react";
import { Container, Button } from "components/UI";
import { company } from "data/company";
import logo from "assets/img/logo-tkj.png";

export default function Footer() {
  return (
    <footer className="site-footer surface-dark">
      <Container>
        <div className="footer-cta">
          <div>
            <span className="eyebrow">Mari bekerja bersama</span>
            <h2>
              Mulai dari kebutuhan.
              <br />
              Wujudkan dengan keahlian.
            </h2>
          </div>
          <div className="button-row">
            <Button href={company.whatsapp}>
              <MessageSquare size={17} aria-hidden="true" />
              Diskusikan Proyek
            </Button>
            <Button href={company.profilePDF} download variant="ghost">
              <Download size={17} aria-hidden="true" />
              Profil Perusahaan
            </Button>
          </div>
        </div>
        <div className="footer-grid">
          <div className="footer-company">
            <Link to="/" className="brand-lockup">
              <span className="brand-mark">
                <img src={logo} alt="" width="52" height="52" />
              </span>
              <span className="brand-name">
                PT. Tanjung Karya Jaya<span>ENGINEERING & MANUFACTURING</span>
              </span>
            </Link>
            <p>
              Inovasi untuk Lingkungan Optimal. Solusi terdepan dalam aliran
              udara dan teknologi listrik pintar untuk kenyamanan dan efisiensi.
            </p>
            <address>{company.address}</address>
            <a className="footer-phone number" href={company.phoneHref}>
              <Phone size={17} aria-hidden="true" />
              {company.phone}
            </a>
          </div>
          <div className="footer-links">
            <h3>Jelajahi</h3>
            <Link to="/profile">Profil Perusahaan</Link>
            <Link to="/#services">Layanan</Link>
            <Link to="/products">Katalog Produk</Link>
            <Link to="/#gallery">Proyek</Link>
            <Link to="/#contact">Kontak</Link>
            <a href={company.profilePDF} download>
              Unduh Profil <span className="download-size">PDF · 39,4 MiB</span>
            </a>
          </div>
          <div className="footer-contact">
            <h3>Hubungi Kami</h3>
            {company.emails.map((email) => (
              <a key={email} href={"mailto:" + email}>
                {email}
              </a>
            ))}
            <a href={company.whatsapp}>WhatsApp</a>
            <h3 className="hours-title">Jam Operasional</h3>
            {company.hours.map((hour) => (
              <p key={hour.days}>
                {hour.days}
                <span className="number">{hour.time}</span>
              </p>
            ))}
          </div>
          <div className="footer-map">
            <h3>Lokasi Kantor</h3>
            <iframe
              title="Lokasi kantor PT. Tanjung Karya Jaya di Bekasi"
              src={company.mapEmbed}
              width="280"
              height="200"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PT. Tanjung Karya Jaya.</span>
          <span>Bekasi · Jabodetabek & sekitarnya</span>
        </div>
      </Container>
    </footer>
  );
}
