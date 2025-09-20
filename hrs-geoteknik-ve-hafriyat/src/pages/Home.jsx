import React from "react";
import { Helmet } from "react-helmet";
import Header from "../components/Header";
import FeatureIcon from "../components/FeatureIcon";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";
import MobileMenu from "../components/MobileMenu";
import Funfact from "../components/Funfact";
import ProjectsPreview from "../project/ProjectsPreview";
import ServiceTab from "../components/ServiceTab";

const Home = () => {
  return (
    <div className="bg-white text-gray-800">
      <Helmet>
        <title>
          HRS Geoteknik ve Hafriyat | Fore Kazık, Zemin Etüdü, Hafriyat
        </title>
        <meta
          name="description"
          content="HRS Geoteknik & Hafriyat olarak fore kazık, zemin etüdü, mini kazık ve hafriyat alanlarında profesyonel çözümler sunuyoruz. Güvenli ve sağlam projeler için bizi tercih edin."
        />
        <meta
          name="keywords"
          content="HRS Geoteknik, fore kazık, zemin etüdü, hafriyat, mini kazık, jeoteknik hizmetler"
        />
      </Helmet>

      <Header />
      <MobileMenu />

      <FeatureIcon />
      <ServiceTab />

      <AboutSection />

      <div className="bg-gray">
        <ProjectsPreview />
      </div>

      <div>
        <Funfact />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
