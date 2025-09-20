import React, { Component } from "react";
import NavBar from "../components/Header";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet";

import MobileMenu from "../components/MobileMenu";

class About extends Component {
  render() {
    return (
      <div>

        <Helmet>
          <title>Hakkımızda | HRS Geoteknik - Fore Kazık & Hafriyat Uzmanı</title>
          <meta
            name="description"
            content="HRS Geoteknik, fore kazık, zemin etüdü, hafriyat ve güçlendirme alanlarında 20+ yıllık tecrübesiyle sağlam ve güvenilir inşaat çözümleri sunar."
          />
        </Helmet>
        
        {/* Navigation bar */}
        <NavBar />

        {/* Başlık ve Arka Plan */}
        <div
          className="breadcrumb-area breadcrumb-bg"
          style={{
            backgroundImage: `url(assets/img/backgrounds/hakkimizda-arka-plan.JPG)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "456px",
            display: "flex",
            alignItems: "flex-start",
            padding: "75px",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              color: "#fff",
              fontSize: "48px",
              fontWeight: "600",
              margin: 0,
              lineHeight: "1.2"

            }}
          >
            Hakkımızda
          </h1>
        </div>

        {/* İçerik */}
        <div className="page-wrapper section-space--inner--top--120">
          <div className="about-section section-space--inner--bottom--120">
            <div className="container">
              <div className="row row-25 align-items-center">
                <div className="col-lg-6 col-12 mb-30">
                  <div className="about-image-two">
                    <video
                      className="video-fill"
                      controls
                      muted
                      poster="assets/img/about/video-kapak.jpg"
                      style={{
                        width: "100%",
                        height: "400px",
                        objectFit: "cover",
                        borderRadius: "12px",
                        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
                        display: "block",
                      }}
                    >
                      <source
                        src={`${process.env.PUBLIC_URL}/assets/img/about/hakkimizda-video.mp4`}
                        type="video/mp4"
                      />
                      Tarayıcınız video öğesini desteklemiyor.
                    </video>
                  </div>
                </div>

                <div className="col-lg-6 col-12 mb-30">
                  <div className="about-content-two">
                    <h3>HRS Geoteknik'e Hoş Geldiniz</h3>
                    <h1>Güçlü Zeminler, Sağlam Yapılar</h1>
                    <h4>
                      Zemin mühendisliği, fore kazık uygulamaları ve hafriyat
                      alanında uzman kadromuz ile projelerinizi güvenle inşa
                      ediyoruz.
                    </h4>
                    <p>
                      HRS Geoteknik olarak, her projeye bilimsel analiz, teknik
                      yetkinlik ve kaliteli ekipman ile yaklaşırız. Uzman
                      mühendis kadromuz ve sektörel tecrübemizle, yapı
                      güvenliğini ve sürdürülebilirliği öncelik kabul ederiz.
                    </p>
                    <a
                      href="/projects"
                      className="ht-btn--default ht-btn--default--dark-hover section-space--top--20"
                    >
                      Projeler
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="about-section"
            style={{ paddingTop: "0px", paddingBottom: "80px" }}
          >
            <div className="container">
              <div className="about-wrapper row">
                <div className="col-sm-6 col-12 order-1 order-lg-2">
                  <div className="about-image about-image-1">
                    <img
                      src="assets/img/about/hakkimizda1.jpg"
                      alt="Şantiye Görseli"
                      className="image-fill"
                    />
                  </div>
                </div>
                <div className="col-sm-6 col-12 order-2 order-lg-3">
                  <div className="about-image about-image-2">
                    <img
                      src="assets/img/about/hakkimizda.jpg"
                      alt="Şantiye Görseli"
                      className="image-fill"
                    />
                  </div>
                </div>
                <div className="col-lg-6 col-12 order-3 order-lg-1">
                  <div className="about-content about-content-1">
                    <h1>
                      <span>20+</span> Yıllık Sektörel Deneyim
                    </h1>
                    <p>
                      Geoteknik mühendisliği, fore kazık, mini kazık ve hafriyat
                      gibi inşaat çözümlerinde yıllara dayanan tecrübemiz ile
                      projelerinizin temelini sağlamlaştırıyoruz.
                    </p>
                  </div>
                </div>
                <div className="col-lg-6 col-12 order-4">
                  <div className="about-content about-content-2">
                    <p>
                      Zemin etüdü, sondaj, temel kazısı ve güçlendirme
                      projelerinde modern teknolojiler ve deneyimli ekiplerle
                      hızlı ve güvenilir hizmet sağlıyoruz. Hedefimiz, her
                      projede uzun ömürlü ve güvenli çözümler üretmektir.
                    </p>
                    <a
                      href={`${process.env.PUBLIC_URL}/contact-us`}
                      className="ht-btn--default ht-btn--default--dark-hover section-space--top--20"
                    >
                      Bize Ulaşın
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        <Footer />
        <MobileMenu />
      </div>
    );
  }
}

export default About;
