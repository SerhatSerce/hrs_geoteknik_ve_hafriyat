import React, { Component } from "react";
import { NavLink } from "react-router-dom";
import MobileMenu from "./MobileMenu";

class Header extends Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.handleScroll = this.handleScroll.bind(this);
    this.mobileMenuElement = React.createRef();
  }

  activeMobileMenu = () => {
    this.mobileMenuElement.current.toggleMobileMenu();
  };

  handleScroll() {
    if (this.mount) {
      this.setState({ scroll: window.scrollY });
    }
  }

  componentDidMount() {
    this.mount = true;
    const el = document.querySelector("nav");
    this.setState({ top: el.offsetTop, height: el.offsetHeight });
    window.addEventListener("scroll", this.handleScroll);
  }

  componentDidUpdate() {
    this.state.scroll > this.state.top
      ? (document.body.style.paddingTop = `${this.state.height}px`)
      : (document.body.style.paddingTop = 0);
  }

  componentWillUnmount() {
    this.mount = false;
  }

  render() {
    return (
      <div>
        {/* Sticky header alanı */}
        <div
          className={`header-area header-sticky header-sticky--default ${
            this.state.scroll > this.state.top ? "is-sticky" : ""
          }`}
        >
          <div className="header-area__desktop header-area__desktop--default">
            {/* Üst bar */}
            <div className="header-top-bar">
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-lg-4">
                    <div className="top-bar-left-wrapper">
                      <div className="social-links social-links--white-topbar d-inline-block">
                        <ul>
                          <li>
                            <a
                              href="https://www.instagram.com/hrsgeoteknik?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <i className="zmdi zmdi-instagram" />
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-8">
                    <div className="top-bar-right-wrapper text-end">
                      <a
                        href="/contact-us"
                        className="ht-btn ht-btn--default d-inline-block"
                      >
                        FİYAT TEKLİFİ AL
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Logo ve iletişim */}
            <div className="header-info-area">
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-lg-12">
                    <div className="header-info-wrapper align-items-center">
                      <div className="logo">
                        <NavLink to="/">
                          <img src="/assets/img/logo/logo.png" alt="Logo" />
                        </NavLink>
                      </div>
                      <div className="header-contact-info">
                        <div className="header-info-single-item d-flex align-items-center mb-2">
                          <div className="header-info-single-item__icon">
                            <i className="zmdi zmdi-smartphone-android" style={{ fontSize: "18px", marginRight: "8px", color: "#1C2B39" }} />
                          </div>
                          <div className="header-info-single-item__content">
                            <h6 className="header-info-single-item__title" style={{ fontSize: "14px", fontWeight: 600 }}>
                              Telefon
                            </h6>
                            <p className="header-info-single-item__subtitle" style={{ color: "#555", fontSize: "14px", margin: 0 }}>
                              +90 532 160 86 67 <br /> +90 535 368 23 01
                            </p>
                          </div>
                        </div>
                        <div className="header-info-single-item d-flex align-items-center">
                          <div className="header-info-single-item__icon">
                            <i className="zmdi zmdi-home" style={{ fontSize: "18px", marginRight: "8px", color: "#1C2B39" }} />
                          </div>
                          <div className="header-info-single-item__content">
                            <h6 className="header-info-single-item__title" style={{ fontSize: "14px", fontWeight: 600 }}>
                              Adres
                            </h6>
                            <p className="header-info-single-item__subtitle" style={{ color: "#555", fontSize: "14px", margin: 0 }}>
                              Ardıçlı Mahallesi, Doğan Araslı Bulvarı,<br />F1 Blok, No: 230-232 O, Daire: 55, Esenyurt / İstanbul
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className="mobile-navigation-icon"
                        id="mobile-menu-trigger"
                        onClick={this.activeMobileMenu}
                      >
                        <i />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Menü */}
            <div className="header-navigation-area default-bg" style={{ padding: "0px 0" }}>
              <div className="container">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="header-navigation header-navigation--header-default position-relative">
                      <div className="header-navigation__nav position-static">
                        <nav>
                          <ul>
                            <li><NavLink to="/">Anasayfa</NavLink></li>
                            <li><NavLink to="/about-us">Hakkımızda</NavLink></li>
                            <li><NavLink to="/projects">Projeler</NavLink></li>
                            <li><NavLink to="/services">Makine Parkuru</NavLink></li>
                            <li><NavLink to="/contact-us">İletişim</NavLink></li>
                          </ul>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Mobil Menü */}
        <MobileMenu ref={this.mobileMenuElement} />
      </div>
    );
  }
}

export default Header;
