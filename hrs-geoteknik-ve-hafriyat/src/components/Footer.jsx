import React, { Component } from "react";
import { animateScroll as scroll } from "react-scroll";

class Footer extends Component {
  state = {};

  scrollToTop = () => {
    scroll.scrollToTop();
  };

  componentDidMount() {
    this.mount = true;
    const el = document.querySelector("nav");
    this.setState({ top: el.offsetTop, height: el.offsetHeight });

    window.addEventListener("scroll", () => {
      if (this.mount) {
        this.setState({ scroll: window.scrollY });
        const scrollBtn = document.getElementById("scroll-top");
        if (scrollBtn) {
          this.state.scroll > this.state.top
            ? scrollBtn.classList.add("show")
            : scrollBtn.classList.remove("show");
        }
      }
    });
  }

  componentWillUnmount() {
    this.mount = false;
  }

  render() {
    return (
      <div>
        <div className="footer-area dark-bg">
          <div className="container">
            <div className="footer-content-wrapper section-space--inner--60">
              <div className="row">
                <div className="col-xl-3 col-lg-3 col-md-12">
                  <div className="footer-intro-wrapper">
                    <div className="footer-logo">
                      <a href="/">
                        <img
                          src="assets/img/logo/logo-light.png"
                          className="img-fluid"
                          alt="HRS Geoteknik"
                        />
                      </a>
                    </div>
                    <div className="footer-desc">
                      HRS Geoteknik; fore kazık, zemin etüdü ve hafriyat
                      çözümleriyle inşaat sektöründe güvenilir ve sağlam
                      projelere imza atar.
                    </div>
                  </div>
                </div>

                <div className="col-xl-2 offset-xl-1 col-lg-3 col-md-4">
                  <div className="footer-widget">
                    <h4 className="footer-widget__title">MENÜ</h4>
                    <ul className="footer-widget__navigation">
                      <li><a href="/">Anasayfa</a></li>
                      <li><a href="/about-us">Hakkımızda</a></li>
                      <li><a href="/projects">Projeler</a></li>
                      <li><a href="/services">Makine Parkuru</a></li>
                      <li><a href="/contact-us">İletişim</a></li>
                    </ul>
                  </div>
                </div>

                <div className="col-xl-2 offset-xl-1 col-lg-3 col-md-4">
                  <div className="footer-widget">
                    <h4 className="footer-widget__title">HİZMETLERİMİZ</h4>
                    <ul className="footer-widget__navigation">
                      <li><a href="/services">Fore Kazık</a></li>
                      <li><a href="/services">Zemin Etüdü</a></li>
                      <li><a href="/services">Mini Kazık</a></li>
                      <li><a href="/services">Hafriyat</a></li>
                      <li><a href="/services">Yıkım</a></li>
                    </ul>
                  </div>
                </div>

                <div className="col-xl-2 offset-xl-1 col-lg-3 col-md-4">
                  <div className="footer-widget mb-0">
                    <h4 className="footer-widget__title">İLETİŞİM</h4>
                    <div className="footer-widget__content">
                      <p className="address">
                        Ardıçlı Mahallesi, Doğan Araslı Bulvarı, F1 Blok,
                        No: 230-232 O, Daire: 55, Esenyurt / İstanbul
                      </p>
                      <ul className="contact-details">
                        <li><span>Tel:</span> +90 532 160 86 67</li>
                        <li><span>Tel:</span> +90 535 368 23 01</li>
                        <li><span>E:</span>hrs.geoteknik@gmail.com</li>
                      </ul>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <div className="footer-copyright-wrapper">
            <div className="footer-copyright text-center">
              <p className="copyright-text">
                &copy; {new Date().getFullYear()} HRS Geoteknik | Tüm Hakları Saklıdır
              </p>
            </div>
          </div>
        </div>

        <button
          className="scroll-top"
          id="scroll-top"
          onClick={this.scrollToTop}
        >
          <i className="ion-android-arrow-up" />
        </button>
      </div>
    );
  }
}

export default Footer;
