import React, { Component } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";

class ServiceTab extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedIndex: 0,
    };
  }

  render() {
    const serviceTabMenuData = [
      { iconName: "geotechnical.png", tabMenuName: "Fore Kazık" },
      { iconName: "excavator.png", tabMenuName: "Hafriyat" },
      { iconName: "pile-boring-equipment.png", tabMenuName: "Zemin Etüdü" },
      { iconName: "backhoe-loader.png", tabMenuName: "Kazı & Dolgu" },
    ];

    const serviceTabContentData = [
      {
        contentTitle: "Fore Kazık",
        contentDesc: [
          "Zemin sondajı ve ön analiz çalışmaları",
          "Rotary ve Kelly Bar sistemleri ile delgi işlemleri",
          "Çamur sirkülasyon sistemi ile çökme önleyici delgi",
          "Demir donatı kafeslerinin hazırlanması ve montajı",
          "Betonarme kazık dökümü (tremie yöntemiyle)",
          "Kazık yük testleri (statik ve dinamik yük testi)",
          "Zemin iyileştirme ve taşıma kapasitesi artırma çözümleri",
        ],
      },
      {
        contentTitle: "Hafriyat",
        contentDesc: [
          "Temel kazıları ve şantiye alanı açılması",
          "Arazi tesviyesi ve kot düzenlemesi",
          "Bina yıkımı ve moloz kaldırma",
          "Şev açma ve stabilize zemin oluşturma",
          "Kamyon, ekskavatör ve yükleyici ile atık tahliyesi",
          "Hafriyat toprağının bertarafı ve çevre düzenlemesi",
        ],
      },
      {
        contentTitle: "Zemin Etüdü",
        contentDesc: [
          "Sondaj delgileri ve zemin örnekleme",
          "Standart Penetrasyon Testi (SPT) uygulanması",
          "Laboratuvar ortamında zemin sınıflandırma",
          "Zemin sıvılaşma analizleri",
          "Emniyet gerilmesi ve taşıma gücü hesaplamaları",
          "Oturma ve kayma analizleri",
          "Raporlama ve temel sistemine yönelik öneriler",
        ],
      },
      {
        contentTitle: "Kazı & Dolgu",
        contentDesc: [
          "Altyapı ve üstyapı kazıları",
          "Kanal ve menfez kazıları",
          "Temel altı dolgu ve zemin dolgusu",
          "Uygun granülometriye sahip dolgu malzemesi seçimi",
          "Katman katman dolgu ve kompaksiyon işlemi",
          "Proctor testi ile sıkışma kontrolü",
          "Dolgu sonrası yüzey düzeltme ve tesviye",
        ],
      },
    ];

    return (
      <div className="service-tab-area section-space--inner--100">
        <div className="container" style={{ maxWidth: "1200px" }}>

          <h1
            style={{
              fontSize: "48px",
              fontWeight: "600",
              textAlign: "center",
              marginBottom: "40px",
              color: "#1C2B39",
            }}
          >
            Faaliyet Alanlarımız
          </h1>

          <Tabs
            selectedIndex={this.state.selectedIndex}
            onSelect={(index) => this.setState({ selectedIndex: index })}
          >
            <div className="row">
              {/* SOL DİKEY MENÜ */}
              <div className="col-lg-6">
                <TabList className="nav flex-column">
                  {serviceTabMenuData.map((item, i) => (
                    <Tab key={i}>
                      <div
                        className="d-flex align-items-center p-3 mb-2 rounded shadow-sm"
                        style={{
                          backgroundColor:
                            this.state.selectedIndex === i ? "#1C2B39" : "#fff",
                          color: this.state.selectedIndex === i ? "#fff" : "#000",
                          cursor: "pointer",
                          transition: "0.3s",
                        }}
                      >
                        <img
                          src={`assets/img/homepng/${item.iconName}`}
                          alt={item.tabMenuName}
                          style={{
                            width: "50px",
                            height: "50px",
                            marginRight: "10px",
                            objectFit: "contain",
                          }}
                        />
                        <strong>{item.tabMenuName}</strong>
                      </div>
                    </Tab>
                  ))}
                </TabList>
              </div>

              {/* SAĞ AÇIKLAMA */}
              <div className="col-lg-6">
                {serviceTabContentData.map((item, i) => (
                  <TabPanel key={i}>
                    <div className="service-tab__content-wrapper py-3 px-2">
                      <h3
                        style={{
                          fontSize: "24px",
                          fontWeight: "bold",
                          marginBottom: "15px",
                          paddingLeft: "22px",
                        }}
                      >
                        {item.contentTitle}
                      </h3>
                      <ul
                        className="list-disc pl-4"
                        style={{ paddingLeft: "20px" }}
                      >
                        {item.contentDesc.map((desc, idx) => (
                          <li
                            key={idx}
                            style={{
                              marginBottom: "10px",
                              fontSize: "16px",
                              lineHeight: "1.6",
                            }}
                          >
                            <span
                              role="img"
                              aria-label="check"
                              style={{ marginRight: "8px" }}
                            >
                              ✅
                            </span>
                            {desc}
                          </li>
                        ))}
                      </ul>
                      <a
                        href="/services"
                        className="ht-btn ht-btn--round"
                        style={{
                          marginTop: "15px",
                          display: "inline-block",
                          marginLeft: "22px",
                        }}
                      >
                        Detayları Gör
                      </a>
                    </div>
                  </TabPanel>
                ))}
              </div>
            </div>
          </Tabs>
        </div>
      </div>
    );
  }
}

export default ServiceTab;
