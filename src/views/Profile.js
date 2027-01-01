import React from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Download,
  MapPin,
  Factory,
  Wind,
  Building2,
} from "lucide-react";
import Header from "components/Navbars/CustomNavbar";
import Footer from "components/Footers/Footer";
import { Container, SectionHeader, Button } from "components/UI";
import { company } from "data/company";
import about from "assets/img/about.jpg";
import site from "assets/img/profile-visi-misi2.jpg";
import "assets/styles/pages.css";
export default function Profile() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="page-intro profile-intro surface-dark">
          <Container>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Beranda</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">Profil Perusahaan</span>
            </nav>
            <span className="eyebrow">Mengenal TKJ / Sejak 2019</span>
            <h1>
              Keahlian engineering.
              <br />
              Komitmen yang terjaga.
            </h1>
            <p>
              PT. Tanjung Karya Jaya — kontraktor Mechanical, Electrical,
              Plumbing, dan HVAC, serta produsen ducting untuk kebutuhan
              bangunan dan industri.
            </p>
            <div className="page-intro-actions">
              <Button href={company.profilePDF} download>
                <Download aria-hidden="true" />
                Unduh Profil Perusahaan
              </Button>
              <span>PDF · 39,4 MiB</span>
            </div>
          </Container>
        </section>
        <section className="section">
          <Container className="profile-story">
            <div>
              <SectionHeader
                number="01"
                eyebrow="Profil Perusahaan"
                title="PT. Tanjung Karya Jaya"
              />
              <div className="profile-location">
                <MapPin size={17} aria-hidden="true" />
                Kabupaten Bekasi, Jawa Barat
              </div>
              <p>
                PT. Tanjung Karya Jaya (TKJ) adalah perusahaan yang bergerak di
                bidang jasa konstruksi, khususnya di bidang Mekanikal Elektrikal
                Plumbing dan HVAC. Kami merupakan perusahaan jasa swasta yang
                berdiri pada tahun 2019, PT. TKJ telah memiliki banyak
                pengalaman dan pelajaran berharga sehingga tangguh dan
                dipercaya.
              </p>
              <p>
                Kepercayaan yang diberikan oleh customer kami telah menghasilkan
                karya-karya konstruksi dan hasil yang memuaskan di berbagai
                sektor seperti gedung perkantoran, gedung komersial, dan pabrik
                di kawasan industri.
              </p>
              <p>
                Berkembangnya perusahaan kami tidak luput juga dari kerja sama
                yang baik dengan seluruh mitra kerja perusahaan mulai dari
                vendor material, sub-kontraktor dan pihak lainnya.
              </p>
            </div>
            <figure>
              <img
                src={about}
                alt="Tim TKJ dan instalasi ducting pada proyek bangunan"
                loading="lazy"
                width="1280"
                height="960"
              />
              <figcaption>Inovasi untuk Lingkungan Optimal.</figcaption>
            </figure>
          </Container>
        </section>
        <section className="section surface-muted">
          <Container>
            <SectionHeader
              number="02"
              eyebrow="Arah & Komitmen"
              title="Visi yang jelas. Langkah yang terarah."
            />
            <div className="vision-layout">
              <img
                className="vision-photo"
                src={site}
                alt="Pekerjaan elektrikal di lokasi proyek TKJ"
                loading="lazy"
                width="1200"
                height="1600"
              />
              <div className="vision-copy">
                <article>
                  <span className="eyebrow">Visi</span>
                  <h3>Menjadi mitra konstruksi yang dipercaya.</h3>
                  <p>
                    Menjadi perusahaan konstruksi terbaik di Indonesia yang
                    menekan pada perkembangan yang berkesinambungan, kepuasan
                    pelanggan dan kesejahteraan pada pemangku kepentingan
                    melalui penerapan tata kelola yang baik dan komitmen
                    terhadap tanggung jawab sosial.
                  </p>
                </article>
                <article>
                  <span className="eyebrow">Misi</span>
                  <h3>Tumbuh melalui kualitas manusia.</h3>
                  <ol>
                    <li>
                      Menyeragamkan pandangan antara pihak manajemen dan
                      karyawan dalam mempertahankan nilai perusahaan dan
                      mencapai tujuan bersama.
                    </li>
                    <li>
                      Memberikan pelatihan dan melaksanakan proses recruitment
                      sumber daya manusia yang tepat untuk menghasilkan tenaga
                      kerja yang kompeten di bidangnya, berdedikasi dan
                      bersemangat tinggi sesuai budaya perusahaan guna mencapai
                      tujuan bersama.
                    </li>
                  </ol>
                </article>
              </div>
            </div>
          </Container>
        </section>
        <section className="section">
          <Container>
            <SectionHeader
              number="03"
              eyebrow="Bidang Usaha"
              title="Terintegrasi dari produksi hingga instalasi."
            />
            <div className="capability-grid">
              <article>
                <Factory size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3>Manufaktur Ducting</h3>
                <p>
                  Produksi tangan pertama ducting PU, BJLS, Spiral, Round, serta
                  Square untuk kebutuhan proyek.
                </p>
                <Button to="/products" variant="link">
                  Jelajahi Produk
                </Button>
              </article>
              <article>
                <Wind size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3>HVAC & MEP</h3>
                <p>
                  Mechanical, Electrical, Plumbing, dan tata udara untuk
                  bangunan komersial maupun industri.
                </p>
                <Button to="/#services" variant="link">
                  Lihat Layanan
                </Button>
              </article>
              <article>
                <Building2 size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3>Infrastruktur & CME</h3>
                <p>
                  Pekerjaan telekomunikasi, tower, jaringan, dan layanan
                  pendukung operasional.
                </p>
                <Button to="/#contact" variant="link">
                  Diskusikan Proyek
                </Button>
              </article>
            </div>
            <div className="profile-correspondence">
              <h3>Kontak & Korespondensi</h3>
              <div>
                {company.emails.map((email) => (
                  <a key={email} href={"mailto:" + email}>
                    {email}
                  </a>
                ))}
              </div>
              <a className="number" href={company.whatsapp}>
                {company.phone}
              </a>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
