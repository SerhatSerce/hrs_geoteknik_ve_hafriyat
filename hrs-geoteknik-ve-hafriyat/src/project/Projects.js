import React, { Component } from "react";
import { Helmet } from "react-helmet";
import NavBar from "../components/Header";
import Footer from "../components/Footer";

class Projects extends Component {
  render() {
    const projects = [
      {
        img: "uyumkent-emlak-konut-iksa-kazik-ankraj.jpeg",
        title: "Uyumkent Sitesi – Emlak Konut Projesi",
        location: "Sefaköy, İstanbul",
        year: "2025",
        scope: "İksa, Ankraj, Hafriyat",
        application:
          "İksa Kazık, Fore Kazık, Ankraj, Kazı & Nakliye, Başlık & Kuşak Kirişi",
        machine: "XCMG XR240E, Sany SR125V, Comacchıo MC15",
        description:
          "Emlak Konut kapsamındaki Uyumkent Sitesi projesinde iksa, temel altı kazık, ankraj ve hafriyat çalışmaları birden fazla makineyle koordineli şekilde yürütülmüş; başlık kirişi ve kuşak kirişi kalıp işçiliği de başarıyla tamamlanmıştır.",
      },
      {
        img: "giresun-bulancak-toki-fore-kazik.jpeg",
        title: "TOKİ Projesi",
        location: "Bulancak, Giresun",
        year: "2025",
        scope: "İksa",
        application: "İksa Fore Kazık (Ø120)",
        machine: "XCMG XR240E",
        description:
          "Bulancak'ta gerçekleştirilen TOKİ projesinde derin kazı alanlarında zemin stabilitesi ve çevre güvenliği sağlamak amacıyla Ø120 iksa fore kazık imalatı mühendislik esaslarına uygun şekilde tamamlanmıştır.",
      },
      {
        img: "samsun-canik-heyelan-iksa-kazik.jpeg",
        title: "Samsun Canik Heyelan Kazık Projesi",
        location: "Canik, Samsun",
        year: "2025",
        scope: "İksa",
        application: "Heyelan İksa Kazığı (Ø100)",
        machine: "XCMG XR240E",
        description:
          "Canik'te heyelan riskine karşı zemin stabilitesini sağlamak amacıyla Ø100 iksa kazık imalatı mühendislik esaslarına uygun şekilde tamamlanmıştır.",
      },
      {
        img: "samsun-merkez-kgm-kopru-fore-kazik.png",
        title: "KGM Projesi",
        location: "Merkez, Samsun",
        year: "2025",
        scope: "Fore Kazık",
        application: "Muhafazalı Fore Kazık (Ø120)",
        machine: "XCMG XR240E",
        description:
          "Samsun Merkez'de KGM kapsamında köprü ayağı için Ø120 muhafazalı fore kazık imalatı zemin güvenliği ve yüksek taşıma kapasitesi sağlanarak mühendislik esaslarına uygun şekilde tamamlanmıştır.",
      },
      {
        img: "samsun-bafra-dsi-kopru-fore-kazik.jpeg",
        title: "DSİ Projesi",
        location: "Bafra, Samsun",
        year: "2025",
        scope: "Fore Kazık",
        application: "Muhafazalı Fore Kazık (Ø100)",
        machine: "XCMG XR240E",
        description:
          "Bafra'da DSİ kapsamında köprü ayağı için Ø100 muhafazalı fore kazık imalatı yüksek taşıma kapasitesi ve zemin güvenliği sağlanarak mühendislik esaslarına uygun şekilde tamamlanmıştır.",
      },
      {
        img: "deniz-koru-sariyer.jpg",
        title: "Deniz Koru Sitesi",
        location: "Sarıyer, İstanbul",
        year: "2025",
        scope: "İksa",
        application: "İksa Kazık",
        machine: "XCMG XR240E",
        description:
          "Sarıyer'de yer alan Deniz Koru Sitesi projesinde derin kazı alanlarında zemin stabilitesi ve çevre güvenliği sağlamak amacıyla iksa kazık imalatı gerçekleştirilmiştir.",
      },
      {
        img: "kentsel-donusum-hafriyat.jpeg",
        title: "Ataş Yapı – 48 Dairelik Kentsel Dönüşüm Projesi",
        location: "Avcılar, İstanbul",
        year: "2025",
        scope: "Hafriyat",
        application: "Kazı & Nakliye",
        machine: "Volvo EC220DL",
        description:
          "Kentsel dönüşüm kapsamındaki 48 dairelik projede yoğun yerleşim alanında kontrollü ve planlı saha organizasyonuyla toplam 5.000 m³ kazı ve nakliye işlemi güvenli şekilde tamamlanmıştır.",
      },
      {
        img: "fi-yapi.jpg",
        title: "Fi Yapı Projesi",
        location: "Esenyurt, İstanbul",
        year: "2024",
        scope: "Saha İçi Düzenleme",
        application: "Hafriyat & Kazı",
        machine: "Hyundai 210 LC-9 & Volvo EC220DL",
        description:
          "Esenyurt'ta yoğun yerleşim alanında yer alan Fi Yapı projesinde kontrollü kazı ve saha organizasyonu başarıyla yürütülmüştür.",
      },
      {
        img: "kirsan-kozmetik.jpg",
        title: "Kırşan Kozmetik Fabrika Hafriyatı",
        location: "Akçaburgaz, İstanbul",
        year: "2024",
        scope: "Hafriyat",
        application: "Kazı & Nakliye",
        machine: "Volvo EC220DL",
        description:
          "Akçaburgaz'da yer alan Kırşan Kozmetik fabrika projesinde hafriyat çalışmaları başarıyla tamamlanmıştır.",
      },
      {
        img: "laço-yemek-fabrikası.jpg",
        title: "Laço Yemek Fabrikası Hafriyatı",
        location: "Akçaburgaz, İstanbul",
        year: "2022",
        scope: "Hafriyat",
        application: "Kazı & Nakliye",
        machine: "Volvo EC220DL",
        description:
          "Akçaburgaz'da fabrika inşaatı amacıyla gerçekleştirilen hafriyat çalışmaları başarıyla tamamlanmıştır.",
      },
      {
        img: "migros-bloklari.jpg",
        title: "Migros Blokları Hafriyatı",
        location: "Avcılar, İstanbul",
        year: "2021",
        scope: "Hafriyat",
        application: "Kazı & Nakliye",
        machine: "Volvo EC220DL",
        description:
          "Avcılar'da yer alan Migros Blokları projesinde toplam 10.000 m³ hafriyat çalışması başarıyla tamamlanmıştır.",
      },
      {
        img: "moloz-kirim.jpg",
        title: "Moloz Kırım Hizmetleri",
        location: "Esenyurt ve çevre ilçeler, İstanbul",
        year: "Süregelen",
        scope: "Moloz Kırım",
        application: "Yıkım & Kırım",
        machine: "JCB 3CX",
        description:
          "Esenyurt başta olmak üzere İstanbul'un çevre ilçelerinde yıkım ve moloz kırım hizmetleri kesintisiz olarak sürdürülmektedir.",
      },
    ];

    const projectList = projects.map((project, i) => (
      <div
        className="col-lg-4 col-md-6 col-12 section-space--bottom--30"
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
                height: "300px",
                backgroundColor: "#f7f7f7",
                overflow: "hidden",
                padding: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={`/assets/img/projects/${project.img}`}
                className="img-fluid"
                alt={project.title}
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
              padding: "24px",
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
              {project.scope}
            </span>

            <h3
              className="title"
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color: "#1C2B39",
                marginBottom: "14px",
                lineHeight: "1.35",
              }}
            >
              {project.title}
            </h3>

            <p
              style={{
                fontSize: "15px",
                lineHeight: "1.7",
                color: "#555555",
                marginBottom: "18px",
              }}
            >
              {project.description}
            </p>

            <div
              style={{
                borderTop: "1px solid #e5e5e5",
                paddingTop: "14px",
              }}
            >
              {[
                { label: "Konum", value: project.location },
                { label: "Yıl", value: project.year },
                { label: "Uygulama", value: project.application },
                { label: "Makine", value: project.machine },
              ].map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "16px",
                    padding: "8px 0",
                    borderBottom: "1px solid #eeeeee",
                    fontSize: "14px",
                    lineHeight: "1.5",
                  }}
                >
                  <strong
                    style={{
                      color: "#1C2B39",
                      minWidth: "34%",
                      fontWeight: 600,
                    }}
                  >
                    {item.label}
                  </strong>
                  <span
                    style={{
                      color: "#555555",
                      textAlign: "right",
                    }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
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
            content="HRS Geoteknik ve Hafriyat olarak tamamladığımız fore kazık, iksa, ankraj, hafriyat, moloz kırım ve zemin güçlendirme projelerimizi inceleyin."
          />
          <meta
            name="keywords"
            content="HRS Geoteknik projeler, fore kazık projeleri, iksa kazık, hafriyat projeleri, ankraj, zemin güçlendirme, DSİ, KGM, TOKİ"
          />
        </Helmet>

        <NavBar />

        <div
          className="breadcrumb-area breadcrumb-bg"
          style={{
            backgroundImage:
              "url(/assets/img/backgrounds/projeler-arka-plan-1.jpg)",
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
            Projeler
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
                  Tamamlanan Geoteknik ve Hafriyat Projelerimiz
                </h2>
                <p
                  style={{
                    color: "#555555",
                    fontSize: "16px",
                    lineHeight: "1.8",
                    marginBottom: 0,
                  }}
                >
                  HRS Geoteknik ve Hafriyat olarak iksa, fore kazık, ankraj,
                  hafriyat, kazı, nakliye ve saha düzenleme alanlarında farklı
                  ölçeklerde projeler yürütüyoruz.
                </p>
              </div>
            </div>

            <div className="row">{projectList}</div>
          </div>
        </div>

        <Footer />
      </div>
    );
  }
}

export default Projects;