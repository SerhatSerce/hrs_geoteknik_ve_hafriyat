import React, { Component } from "react";
import NavBar from "../components/Header";
import Footer from "../components/Footer";
import { Helmet } from "react-helmet";

class Services extends Component {
  render() {
    const machines = [
      {
        img: "XCMG_XR240E.jpg",
        title: "XCMG XR240E Fore Kazık Makinesi",
        type: "Fore Kazık Makinesi",
        model: "XCMG XR240E",
        year: "2025",
        usage:
          "Derin temel, fore kazık, zemin güçlendirme ve büyük ölçekli geoteknik uygulamalarda kullanılır.",
        specs: [
          { label: "Maksimum Delme Çapı", value: "2.200 mm" },
          { label: "Maksimum Delme Derinliği", value: "70 m" },
          { label: "Rotary Tork", value: "240 kN·m" },
          { label: "Motor Gücü", value: "270 kW" },
        ],
        highlight:
          "Yüksek tork ve derin delgi kapasitesiyle zorlu zemin koşullarında güçlü fore kazık uygulamaları sağlar.",
      },
      {
        img: "VOLVO_EC220DL.jpg",
        title: "Volvo EC220DL Ekskavatör",
        type: "Ekskavatör",
        model: "Volvo EC220DL",
        year: "2022",
        usage:
          "Temel kazısı, hafriyat, saha düzenleme, kanal açma ve yükleme çalışmalarında kullanılır.",
        specs: [
          { label: "Motor Gücü", value: "165 hp / 123 kW" },
          { label: "Maksimum Kazma Derinliği", value: "7,33 m" },
          { label: "Maksimum Kazma Erişimi", value: "10,39 m" },
          { label: "Çalışma Ağırlığı", value: "24,4 ton" },
        ],
        highlight:
          "Yüksek kazı derinliği ve erişim kapasitesiyle büyük hacimli hafriyat işlerinde verimli saha operasyonu sağlar.",
      },
      {
        img: "SDLG_E6215H.jpg",
        title: "SDLG E6215H Ekskavatör",
        type: "Ekskavatör",
        model: "SDLG E6215H",
        year: "2025",
        usage:
          "Hafriyat, temel kazısı, zemin düzenleme, yükleme ve şantiye içi kazı operasyonlarında kullanılır.",
        specs: [
          { label: "Motor Gücü", value: "127 kW / 170 hp" },
          { label: "Maksimum Kazma Derinliği", value: "6,73 m" },
          { label: "Maksimum Kazma Erişimi", value: "9,94 m" },
          { label: "Kepçe Kapasitesi", value: "1,1 m³" },
          { label: "Çalışma Ağırlığı", value: "21.500 kg" },
        ],
        highlight:
          "Yeni model yapısı, güçlü motoru ve yüksek kepçe kapasitesiyle orta ve büyük ölçekli hafriyat işlerinde etkin performans sunar.",
      },
      {
        img: "JCB_3CX.jpg",
        title: "JCB 3CX ECO Kazıcı Yükleyici",
        type: "Kazıcı Yükleyici",
        model: "JCB 3CX ECO",
        year: "2024",
        usage:
          "Dar alan kazıları, yükleme, kanal çalışmaları, saha içi düzenleme ve yardımcı şantiye operasyonlarında kullanılır.",
        specs: [
          { label: "Motor Gücü", value: "55 kW / 74 hp" },
          { label: "Maksimum Kazma Derinliği", value: "6,51 m" },
          { label: "Kepçe Kapasitesi", value: "1,0 m³" },
          { label: "Çalışma Ağırlığı", value: "7.400 kg" },
        ],
        highlight:
          "Kazıcı ve yükleyici özelliği sayesinde küçük ve orta ölçekli saha işlerinde hızlı, esnek ve pratik çözüm sağlar.",
      },
      {
        img: "sany-sth1840.jpeg",
        title: "SANY STH 1840 Teleskopik Yükleyici",
        type: "Teleskopik Yükleyici",
        model: "SANY STH 1840",
        year: "2026",
        usage:
          "Şantiye içi malzeme taşıma, yük kaldırma, ekipman sevki, yüksek noktalara erişim ve saha lojistiği çalışmalarında kullanılır.",
        specs: [
          { label: "Maksimum Kaldırma Kapasitesi", value: "4.000 kg" },
          { label: "Maksimum Kaldırma Yüksekliği", value: "17.550 mm" },
          { label: "Motor Gücü", value: "55 kW" },
        ],
        highlight:
          "Yüksek kaldırma kapasitesi ve erişim yüksekliği sayesinde şantiye içi taşıma, yükleme ve yüksek erişim operasyonlarında güçlü destek sağlar.",
      },
    ];

    const machineList = machines.map((machine, i) => (
      <div
        className="col-lg-6 col-md-6 col-12 section-space--bottom--30"
        key={i}
      >
        <div
          className="service-grid-item service-grid-item--style2"
          style={{
            height: "100%",
            borderRadius: "12px",
            overflow: "hidden",
            backgroundColor: "#ffffff",
            boxShadow: "0 4px 18px rgba(0, 0, 0, 0.08)",
          }}
        >
          <div className="service-grid-item__image">
            <div
              className="service-grid-item__image-wrapper"
              style={{
                height: "430px",
                backgroundColor: "#f7f7f7",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                overflow: "hidden",
                padding: "20px",
              }}
            >
              <img
                src={`/assets/img/services/${machine.img}`}
                alt={machine.title}
                className="service-card-image"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  objectPosition: "center center",
                  transition: "transform 0.3s ease-in-out",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.02)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>
          </div>

          <div
            className="service-grid-item__content"
            style={{
              padding: "26px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                backgroundColor: "#1C2B39",
                color: "#ffffff",
                padding: "6px 14px",
                borderRadius: "20px",
                fontSize: "13px",
                fontWeight: 600,
                marginBottom: "14px",
              }}
            >
              {machine.type}
            </span>

            <h3
              className="title"
              style={{
                fontSize: "24px",
                fontWeight: 700,
                color: "#1C2B39",
                marginBottom: "16px",
                lineHeight: "1.35",
              }}
            >
              {machine.title}
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "10px",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  backgroundColor: "#f7f7f7",
                  padding: "12px",
                  borderRadius: "8px",
                }}
              >
                <strong
                  style={{
                    display: "block",
                    fontSize: "13px",
                    color: "#777777",
                    marginBottom: "4px",
                  }}
                >
                  Makine Modeli
                </strong>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#1C2B39",
                  }}
                >
                  {machine.model}
                </span>
              </div>

              <div
                style={{
                  backgroundColor: "#f7f7f7",
                  padding: "12px",
                  borderRadius: "8px",
                }}
              >
                <strong
                  style={{
                    display: "block",
                    fontSize: "13px",
                    color: "#777777",
                    marginBottom: "4px",
                  }}
                >
                  Üretim Yılı
                </strong>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#1C2B39",
                  }}
                >
                  {machine.year}
                </span>
              </div>
            </div>

            <p
              style={{
                fontSize: "15px",
                lineHeight: "1.7",
                color: "#555555",
                marginBottom: "18px",
              }}
            >
              {machine.usage}
            </p>

            <div
              style={{
                borderTop: "1px solid #e5e5e5",
                paddingTop: "14px",
                marginBottom: "18px",
              }}
            >
              {machine.specs.map((spec, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "18px",
                    padding: "9px 0",
                    borderBottom: "1px solid #eeeeee",
                    fontSize: "15px",
                    lineHeight: "1.5",
                  }}
                >
                  <strong
                    style={{
                      color: "#1C2B39",
                      minWidth: "46%",
                      fontWeight: 600,
                    }}
                  >
                    {spec.label}
                  </strong>
                  <span
                    style={{
                      textAlign: "right",
                      color: "#555555",
                    }}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "#f4f6f8",
                borderLeft: "4px solid #1C2B39",
                padding: "14px 16px",
                borderRadius: "6px",
              }}
            >
              <strong
                style={{
                  display: "block",
                  color: "#1C2B39",
                  marginBottom: "6px",
                  fontSize: "15px",
                }}
              >
                Saha Kabiliyeti
              </strong>
              <p
                style={{
                  margin: 0,
                  fontSize: "14px",
                  lineHeight: "1.6",
                  color: "#555555",
                }}
              >
                {machine.highlight}
              </p>
            </div>
          </div>
        </div>
      </div>
    ));

    return (
      <div>
        <Helmet>
          <title>Makine Parkuru | HRS Geoteknik ve Hafriyat</title>
          <meta
            name="description"
            content="HRS Geoteknik ve Hafriyat makine parkuru: fore kazık makinesi, ekskavatör, kazıcı yükleyici ve teleskopik yükleyici ekipmanlarımızla geoteknik ve hafriyat projelerinde güçlü saha kapasitesi sunuyoruz."
          />
          <meta
            name="keywords"
            content="HRS Geoteknik makine parkuru, fore kazık makinesi, XCMG XR240E, Volvo EC220DL, SDLG E6215H, JCB 3CX ECO, SANY STH 1840"
          />
        </Helmet>

        <NavBar />

        <div
          className="breadcrumb-area breadcrumb-bg"
          style={{
            backgroundImage:
              "url(/assets/img/backgrounds/makine-parkuru-arka-plan.jpg)",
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
              color: "#ffffff",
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
            <div className="row section-space--bottom--40">
              <div className="col-lg-10 mx-auto text-center">
                <h2
                  style={{
                    color: "#1C2B39",
                    fontSize: "36px",
                    fontWeight: 700,
                    marginBottom: "16px",
                  }}
                >
                  Güçlü Makine Parkuru, Güvenilir Saha Performansı
                </h2>
                <p
                  style={{
                    color: "#555555",
                    fontSize: "16px",
                    lineHeight: "1.8",
                    marginBottom: 0,
                  }}
                >
                  HRS Geoteknik ve Hafriyat olarak fore kazık, hafriyat,
                  temel kazısı, saha düzenleme ve şantiye içi yükleme
                  operasyonlarında modern ve güçlü ekipmanlarımızla
                  profesyonel çözümler sunuyoruz.
                </p>
              </div>
            </div>

            <div className="row">{machineList}</div>
          </div>
        </div>

        <Footer />
      </div>
    );
  }
}

export default Services;