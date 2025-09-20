import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class MobileMenu extends Component {
  state = {
    active: false,
  };

  toggleMobileMenu = () => {
    this.setState((prevState) => ({
      active: !prevState.active,
    }));
  };

  componentDidMount() {
    const offCanvasNav = document.getElementById('offcanvas-navigation');
    const offCanvasNavSubMenu = offCanvasNav.querySelectorAll('.sub-menu');

    for (let i = 0; i < offCanvasNavSubMenu.length; i++) {
      offCanvasNavSubMenu[i].insertAdjacentHTML(
        'beforebegin',
        "<span class='menu-expand'><i></i></span>"
      );
    }

    const menuExpand = offCanvasNav.querySelectorAll('.menu-expand');
    const numMenuExpand = menuExpand.length;

    function sideMenuExpand() {
      if (this.parentElement.classList.contains('active')) {
        this.parentElement.classList.remove('active');
      } else {
        for (let i = 0; i < numMenuExpand; i++) {
          menuExpand[i].parentElement.classList.remove('active');
        }
        this.parentElement.classList.add('active');
      }
    }

    for (let i = 0; i < numMenuExpand; i++) {
      menuExpand[i].addEventListener('click', sideMenuExpand);
    }
  }

  render() {
    return (
      <div>
        <div
          className={`offcanvas-mobile-menu ${this.state.active ? 'active' : ''}`}
          id="mobile-menu-overlay"
        >
          <button
            className="offcanvas-menu-close"
            id="mobile-menu-close-trigger"
            onClick={this.toggleMobileMenu}
            aria-label="Menüyü Kapat"
          >
            <i className="ion-android-close" />
          </button>

          <div className="offcanvas-wrapper">
            <div className="offcanvas-inner-content">
              <nav className="offcanvas-navigation" id="offcanvas-navigation">
                <ul>
                  <li><Link to="/">Anasayfa</Link></li>
                  <li><Link to="/about-us">Hakkımızda</Link></li>
                  <li><Link to="/services">Makine Parkuru</Link></li>
                  <li><Link to="/projects">Projeler</Link></li>
                  <li><Link to="/contact-us">İletişim</Link></li>
                </ul>
              </nav>

              <div className="offcanvas-widget-area">
                <div className="off-canvas-contact-widget">
                  <h4>İletişim</h4>
                  <ul className="header-contact-info__list">
                    <li>
                      <i className="ion-android-phone-portrait" />{' '}
                      <a href="tel:+905321608667">+90 532 160 86 67</a>
                    </li>
                    <li>
                      <i className="ion-android-phone-portrait" />{' '}
                      <a href="tel:+905353682301">+90 535 368 23 01</a>
                    </li>
                    <li>
                      <i className="ion-android-mail" />{' '}
                      <a href="mailto:info@hrsgeoteknik.com">info@hrsgeoteknik.com</a>
                    </li>
                  </ul>
                </div>

                <div className="off-canvas-widget-social">
                  <h4>Bizi Takip Edin</h4>
                  <a
                    href="https://www.instagram.com/hrshafriyatvegeoteknik"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Instagram"
                  >
                    <i className="fa fa-instagram" />
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default MobileMenu;
