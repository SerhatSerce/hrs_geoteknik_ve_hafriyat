import React, { Component } from "react";

class AboutText extends Component {
  render() {
    return (
      <div>
        <div
          className="about-text-area grey-bg section-space--inner--120"
          style={{ marginBottom: "60px" }}
        >
          <div className="container">
            <div className="row align-items-center">
              {/* Yazı Alanı */}
              <div className="col-lg-6 col-md-6">
                <div className="video-cta-content">
                  <h3
                    className="video-cta-content__title"
                    style={{
                      fontSize: "28px",
                      fontWeight: 700,
                      lineHeight: 1.4,
                    }}
                  >
                    Fore Kazık ve Hafriyatta <br /> Uzman Kadro
                  </h3>
                  <p
                    className="video-cta-content__text"
                    style={{
                      marginTop: "15px",
                      marginBottom: "25px",
                      fontSize: "16px",
                      lineHeight: 1.8,
                    }}
                  >
                    HRS Geoteknik; fore kazık, jet grout, mini kazık, ankraj ve
                    hafriyat alanlarında uzmanlaşmış bir ekipten oluşur. Modern
                    makinelerimiz ve mühendislik çözümlerimizle, her zemine
                    uygun güvenli ve ekonomik uygulamalar sunuyoruz. Her projeye
                    özel analizlerimizle, kalıcı çözümler üretiyoruz.
                  </p>
                  <a
                    href={`${process.env.PUBLIC_URL}/contact-us`}
                    className="ht-btn ht-btn--round"
                    style={{ padding: "10px 25px", fontWeight: 500 }}
                  >
                    BİZE ULAŞIN
                  </a>
                </div>
              </div>

              {/* Görsel Alanı */}
              <div className="col-md-6">
                <img
                  src="assets/img/backgrounds/anasayfa-enaltı.jpg"
                  className="img-fluid rounded shadow"
                  alt="HRS Geoteknik Hakkında"
                  style={{
                    width: "100%",
                    maxHeight: "450px",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default AboutText;
