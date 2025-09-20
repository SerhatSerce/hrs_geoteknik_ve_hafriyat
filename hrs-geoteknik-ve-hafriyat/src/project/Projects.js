import React, { Component } from "react";
import { Helmet } from "react-helmet";
import NavBar from "../components/Header";
import Footer from "../components/Footer";
import MobileMenu from "../components/MobileMenu";

class Projects extends Component {
  render() {
    const data = [
      {
        img: "deniz-koru-sariyer.jpg",
        projectTitle: "Deniz Koru Sarıyer Projesi",
        projectSubtitle:
          "Fore kazık uygulamasıyla temel güçlendirme çalışmaları tamamlandı.",
      },
      {
        img: "fi-yapi.jpg",
        projectTitle: "Fi Yapı Projesi",
        projectSubtitle:
          "Şantiye sahasında kontrollü hafriyat ve zemin düzenleme çalışmaları yapıldı.",
      },
      {
        img: "kirsan-kozmetik.jpg",
        projectTitle: "Kırsan Kozmetik Projesi",
        projectSubtitle:
          "Kırşan Kozmetik fabrikası için temel kazısı ve hafriyat çalışmaları gerçekleştirildi.",
      },
      {
        img: "migros-bloklari.jpg",
        projectTitle: "Migros Blokları Projesi",
        projectSubtitle:
          "Migros Blokları sitesinde 4 blokluk geniş alanda kapsamlı hafriyat çalışması yapıldı.",
      },
      {
        img: "moloz-kirim.jpg",
        projectTitle: "Yıkım ve Kırım Projesi",
        projectSubtitle:
          "Yıkım ve moloz kırım işlemleri uzman ekip ve ekipmanlarımızla gerçekleştirilmiştir.",
      },
      {
        img: "laço-yemek-fabrikası.jpg",
        projectTitle: "Laço Yemek Fabrikası Projesi",
        projectSubtitle:
          "Laço Yemek Fabrikası'nın tüm hafriyat işleri güvenli ve profesyonel şekilde tamamlandı.",
      },
    ];

    const Datalist = data.map((val, i) => (
      <div className="col-lg-4 col-sm-6 col-12 section-space--bottom--30" key={i}>
        <div className="service-grid-item service-grid-item--style2">
          <div className="service-grid-item__image">
            <div className="service-grid-item__image-wrapper">
              <img
                src={`assets/img/projects/${val.img}`}
                className="img-fluid"
                alt={val.projectTitle}
                style={{ transition: "transform 0.3s", transform: "scale(1)" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
          </div>
          <div className="service-grid-item__content">
            <h3 className="title">{val.projectTitle}</h3>
            <p className="subtitle">{val.projectSubtitle}</p>
          </div>
        </div>
      </div>
    ));

    return (
      <div>
        <Helmet>
          <title>Projelerimiz | HRS Geoteknik ve Hafriyat</title>
          <meta
            name="description"
            content="HRS Geoteknik olarak gerçekleştirdiğimiz fore kazık, hafriyat ve zemin güçlendirme projelerimizi inceleyin. Güvenilir ve profesyonel çözümler."
          />
          <meta
            name="keywords"
            content="HRS Geoteknik projeler, fore kazık projeleri, hafriyat işleri, zemin güçlendirme"
          />
        </Helmet>

        <NavBar />

        <div
          className="breadcrumb-area breadcrumb-bg"
          style={{
            backgroundImage: `url(assets/img/backgrounds/projeler-arka-plan-1.jpg)`,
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
          <h1 style={{ color: "#fff", fontSize: "48px", fontWeight: "600", margin: 0 }}>
            Projeler
          </h1>
        </div>

        <div className="page-wrapper section-space--inner--120">
          <div className="project-section">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="project-item-wrapper">
                    <div className="row">{Datalist}</div>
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

export default Projects;
