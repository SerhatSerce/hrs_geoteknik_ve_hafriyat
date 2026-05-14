import React from "react";
import { Link } from "react-router-dom";

const ProjectsPreview = () => {
  const featuredProjects = [
    {
      img: "uyumkent-emlak-konut-iksa-kazik-ankraj.jpeg",
      title: "Uyumkent Sitesi – Emlak Konut Projesi",
      location: "Sefaköy, İstanbul",
      year: "2025",
      scope: "İksa, Ankraj, Hafriyat",
      description:
        "Emlak Konut kapsamındaki projede iksa, temel altı kazık, ankraj, hafriyat ve kalıp işçiliği koordineli şekilde yürütülmüştür.",
    },
    {
      img: "giresun-bulancak-toki-fore-kazik.jpeg",
      title: "TOKİ Projesi",
      location: "Bulancak, Giresun",
      year: "2025",
      scope: "İksa Fore Kazık",
      description:
        "Bulancak'ta gerçekleştirilen TOKİ projesinde Ø120 iksa fore kazık imalatı mühendislik esaslarına uygun şekilde tamamlanmıştır.",
    },
    {
      img: "samsun-canik-heyelan-iksa-kazik.jpeg",
      title: "Samsun Canik Heyelan Kazık Projesi",
      location: "Canik, Samsun",
      year: "2025",
      scope: "Heyelan İksa Kazığı",
      description:
        "Heyelan riskine karşı zemin stabilitesini sağlamak amacıyla Ø100 iksa kazık imalatı gerçekleştirilmiştir.",
    },
  ];

  return (
    <div className="page-wrapper section-space--inner--100">
      <div className="project-section">
        <div className="container">
          <div className="row mb-4">
            <div className="col text-center">
              <h1
                style={{
                  color: "#1C2B39",
                  fontSize: "48px",
                  fontWeight: "600",
                  marginBottom: "16px",
                }}
              >
                Öne Çıkan Projeler
              </h1>
              <p
                style={{
                  maxWidth: "760px",
                  margin: "0 auto 34px",
                  color: "#555555",
                  fontSize: "16px",
                  lineHeight: "1.8",
                }}
              >
                Geoteknik mühendislik, iksa, fore kazık, ankraj ve hafriyat
                alanlarında tamamladığımız seçili projelerden bazıları.
              </p>
            </div>
          </div>

          <div className="row">
            {featuredProjects.map((project, i) => (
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
                        height: "280px",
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
                        fontSize: "21px",
                        fontWeight: 700,
                        color: "#1C2B39",
                        marginBottom: "12px",
                        lineHeight: "1.35",
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      style={{
                        fontSize: "15px",
                        color: "#555555",
                        lineHeight: "1.7",
                        marginBottom: "16px",
                      }}
                    >
                      {project.description}
                    </p>

                    <div
                      style={{
                        borderTop: "1px solid #eeeeee",
                        paddingTop: "12px",
                        fontSize: "14px",
                        color: "#555555",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "12px",
                          marginBottom: "8px",
                        }}
                      >
                        <strong style={{ color: "#1C2B39" }}>Konum</strong>
                        <span>{project.location}</span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "12px",
                        }}
                      >
                        <strong style={{ color: "#1C2B39" }}>Yıl</strong>
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="row mt-4">
            <div className="col text-center">
              <Link
                to="/projects"
                style={{
                  backgroundColor: "#1C2B39",
                  color: "#ffffff",
                  padding: "13px 28px",
                  borderRadius: "6px",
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