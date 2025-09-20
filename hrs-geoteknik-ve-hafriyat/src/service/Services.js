import React, { Component } from "react";
import NavBar from "../components/Header";
import Footer from "../components/Footer";
import MobileMenu from "../components/MobileMenu";
import { Helmet } from "react-helmet";

class Services extends Component {
  render() {
    const data = [
      {
        img: "XCMG_XR240E.jpg",
        serviceTitle: "XCMG Fore Kazık",
        serviceSubtitle:
          "XR 240E derin temel kazılarında yüksek tork ve delme kapasitesiyle çalışan, tam hidrolik rotari sistemli fore kazık makinesidir. Zorlu zemin koşullarında kesintisiz performans sağlar.",
      },
      {
        img: "VOLVO_EC220DL.jpg",
        serviceTitle: "Volvo Ekskavatör",
        serviceSubtitle:
          "EC 220DL güçlü motoru ve optimize edilmiş hidrolik sistemiyle, ağır yük altındaki kazı ve yükleme işlemlerini verimli şekilde tamamlar. Gelişmiş kabin ergonomisi ile operatör konforu sağlar.",
      },
      {
        img: "SDLG_E6215H.jpg",
        serviceTitle: "SDLG Ekskavatör",
        serviceSubtitle:
          "E6215H yüksek kazı kapasitesi ve düşük yakıt tüketimiyle orta ölçekli projeler için idealdir. Güçlü yürüyüş sistemiyle dengeli hareket sağlar. Dar alanlarda çalışmasıyla güvenli ve verimli operasyon sunar.",
      },
      {
        img: "JCB_3CX.jpg",
        serviceTitle: "JCB Bekoloder",
        serviceSubtitle:
          "3CX çift taraflı kazı ve yükleme kabiliyeti ile dar alanlarda üstün manevra sağlar. Eklemli bom sistemi ile farklı derinliklerde esnek çalışma imkânı sunar.",
      },
    ];

    const Datalist = data.map((val, i) => (
      <div className="col-lg-6 col-sm-6 col-12 section-space--bottom--30" key={i}>
        <div className="service-grid-item service-grid-item--style2">
          <div className="service-grid-item__image">
            <div
              className="service-grid-item__image-wrapper"
              style={{
                height: "475px",
                backgroundColor: "#f9f9f9",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                overflow: "hidden",
                marginBottom: "15px",
              }}
            >
              <img
                src={`${process.env.PUBLIC_URL}/assets/img/services/${val.img}`}
                alt={val.serviceTitle}
                className="service-card-image"
              />
            </div>
          </div>
          <div className="service-grid-item__content">
            <h3 className="title">{val.serviceTitle}</h3>
            <p className="subtitle">{val.serviceSubtitle}</p>
          </div>
        </div>
      </div>
    ));

    return (
      <div>
                <Helmet>
          <title>Makine Parkuru | HRS Geoteknik</title>
          <meta
            name="description"
            content="HRS Geoteknik Makine Parkuru: Fore kazık makineleri, ekskavatörler ve bekoloder ekipmanlarımızla projelerinize güçlü çözümler sunuyoruz."
          />
        </Helmet>
        <NavBar />

        <div
          className="breadcrumb-area breadcrumb-bg"
          style={{
            backgroundImage: `url(assets/img/backgrounds/makine-parkuru-arka-plan.jpg)`,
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
            }}
          >
            Makine Parkuru
          </h1>
        </div>

        <div className="page-wrapper section-space--inner--120">
          <div className="container">
            <div className="row">{Datalist}</div>
          </div>
        </div>

        <Footer />
        <MobileMenu />
      </div>
    );
  }
}

export default Services;
