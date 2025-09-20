import React, { Component } from "react";
import { Helmet } from "react-helmet";
import NavBar from "../components/Header";
import Footer from "../components/Footer";
import MobileMenu from "../components/MobileMenu";

class Contact extends Component {
  render() {
    return (
      <div>
        <Helmet>
          <title>İletişim | HRS Geoteknik ve Hafriyat</title>
          <meta
            name="description"
            content="HRS Geoteknik ile iletişime geçin. Fore kazık, hafriyat ve zemin etüdü hizmetlerimiz hakkında detaylı bilgi ve teklif almak için bize ulaşabilirsiniz."
          />
          <meta
            name="keywords"
            content="HRS Geoteknik iletişim, hafriyat iletişim, fore kazık firma iletişim"
          />
        </Helmet>

        <NavBar />

        <div
          className="breadcrumb-area breadcrumb-bg"
          style={{
            backgroundImage: `url(assets/img/backgrounds/iletişim-arka-plan-1.jpg)`,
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
            İletişim
          </h1>
        </div>

        <div className="page-wrapper section-space--inner--120">
          <div className="contact-section">
            <div className="container">
              <div className="row section-space--bottom--50">
                <div className="col">
                  <div className="contact-map">
                    <iframe
                      title="HRS Geoteknik Konum Haritası"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.1234065733947!2d28.67393977551584!3d41.04443031719883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14caa716f6600433%3A0xf7987c635bb0af75!2sHRS%20GEOTEKN%C4%B0K%20VE%20HAFR%C4%B0YAT!5e0!3m2!1str!2str!4v1752327529304!5m2!1str!2str"
                      width="100%"
                      height="450"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-lg-4 col-12">
                  <div className="contact-information">
                    <h3>İletişim Bilgileri</h3>
                    <ul>
                      <li>
                        <span className="icon"><i className="ion-android-map" /></span>
                        <span className="text">
                          Ardıçlı Mahallesi, Doğan Araslı Bulvarı, F1 Blok, No: 230-232 O, Daire: 55, Esenyurt / İstanbul
                        </span>
                      </li>
                      <li>
                        <span className="icon"><i className="ion-ios-telephone-outline" /></span>
                        <span className="text">
                          <a href="tel:+905321608667">+90 532 160 86 67</a><br />
                          <a href="tel:+905353682301">+90 535 368 23 01</a>
                        </span>
                      </li>
                      <li>
                        <span className="icon"><i className="ion-ios-email-outline" /></span>
                        <span className="text">
                          <a href="mailto:hrs.geoteknik@gmail.com">hrs.geoteknik@gmail.com</a>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="col-lg-8 col-12">
                  <div className="contact-form">
                    <form id="contact-form">
                      <div className="row row-10">
                        <div className="col-md-6 col-12 section-space--bottom--20">
                          <input name="con_name" type="text" placeholder="Adınız" />
                        </div>
                        <div className="col-md-6 col-12 section-space--bottom--20">
                          <input name="con_email" type="email" placeholder="E-posta Adresiniz" />
                        </div>
                        <div className="col-12">
                          <textarea name="con_message" placeholder="Mesajınız" defaultValue={""} />
                        </div>
                        <div className="col-12">
                          <button>Mesaj Gönder</button>
                        </div>
                      </div>
                    </form>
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

export default Contact;
