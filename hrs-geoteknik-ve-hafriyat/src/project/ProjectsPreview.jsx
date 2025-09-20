import React from "react";
import { Link } from "react-router-dom";

const ProjectsPreview = () => {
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
        "Fabrika için temel kazısı ve hafriyat çalışmaları gerçekleştirildi.",
    },
  ];

  return (
    <div className="page-wrapper section-space--inner--0">
      <div className="project-section">
        <div className="container">
          <div className="row mb-4">
            <div className="col text-center">
              <h1 style={{
                color: "#1C2B39",
                fontSize: "48px",
                fontWeight: "600",
                marginBottom: "40px",
              }}>
                Öne Çıkan Projeler
              </h1>
            </div>
          </div>

          <div className="row">
            {data.map((val, i) => (
              <div className="col-lg-4 col-sm-6 col-12 section-space--bottom--00" key={i}>
                <div className="service-grid-item service-grid-item--style2">
                  <div className="service-grid-item__image">
                    <div className="service-grid-item__image-wrapper">
                      <img
                        src={`assets/img/projects/${val.img}`}
                        className="img-fluid"
                        alt={val.projectTitle}
                        style={{
                          transition: "transform 0.3s ease-in-out",
                          transform: "scale(1)",
                        }}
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
            ))}
          </div>

          <div className="row mt-5">
            <div className="col text-center">
              <Link
                to="/projects"
                style={{
                  backgroundColor: "#1C2B39",
                  color: "#FFFFFF",
                  padding: "12px 24px",
                  borderRadius: "5px",
                  display: "inline-block",
                  fontWeight: "600",
                  textDecoration: "none",
                }}
              >
                Tüm Projeleri Gör
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPreview;
