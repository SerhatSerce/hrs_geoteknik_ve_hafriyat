import React, { Component } from 'react';
import { Helmet } from 'react-helmet';
import NavBar from '../components/Header';
import Footer from '../components/Footer';
import MobileMenu from '../components/MobileMenu';
import { Link } from 'react-router-dom';

class PageNotFound extends Component {
  render() {
    return (
      <div>
        <Helmet>
          <title>404 Sayfa Bulunamadı | HRS Geoteknik ve Hafriyat</title>
          <meta
            name="description"
            content="Üzgünüz, aradığınız sayfa bulunamadı. Lütfen anasayfaya dönerek gezintinize devam edin."
          />
          <meta name="robots" content="noindex, follow" />
        </Helmet>

        <NavBar />

        <div>
          <div className="error-page-wrapper d-flex align-items-center">
            <div className="container">
              <div className="row">
                <div className="col-lg-6 col-md-9 m-auto text-center">
                  <div className="error-content-centered d-flex align-items-center justify-content-center">
                    <div className="error-page-content-wrap">
                      <h2>404</h2>
                      <h3>Sayfa Bulunamadı</h3>
                      <p>
                        Aradığınız sayfa mevcut değil, taşınmış olabilir veya geçici olarak kullanılamıyor.
                      </p>
                      <Link
                        to="/"
                        className="ht-btn ht-btn--default ht-btn--default--dark-hover"
                      >
                        Anasayfaya Dön
                      </Link>
                    </div>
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

export default PageNotFound;
