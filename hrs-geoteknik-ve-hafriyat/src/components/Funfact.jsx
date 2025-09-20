import React, { Component } from "react";
import CountUp from "react-countup";
import VisibilitySensor from "react-visibility-sensor";

class Funfact extends Component {
  state = {
    didViewCountUp: false,
  };

  onVisibilityChange = (isVisible) => {
    if (isVisible) {
      this.setState({ didViewCountUp: true });
    }
  };

  render() {
    let data = [
      { img: "funfact-project.png", countNum: 369, countTitle: "Projects" },
      { img: "funfact-clients.png", countNum: 123, countTitle: "Clients" },
      { img: "funfact-success.png", countNum: 369, countTitle: "Success" },
      { img: "funfact-award.png", countNum: 357, countTitle: "Awards" },
    ];

    let DataList = data.map((val, i) => {
      return (
        <div className="col-md-3 col-6 section-space--bottom--30" key={i}>
          <div
            className="funfact-card"
            style={{
              background: "#f9f9f9",
              borderRadius: "12px",
              padding: "30px 20px",
              textAlign: "center",
              boxShadow: "0 2px 10px rgba(0, 0, 0, 0.05)",
              transition: "transform 0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.03)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <img
              src={`assets/img/icons/${val.img}`}
              alt={val.countTitle}
              style={{ height: "60px", marginBottom: "34px" }}
            />
            <h1
              className="counter"
              style={{
                fontSize: "42px",
                color: "#000",
                marginBottom: "10px",
              }}
            >
              <VisibilitySensor
                onChange={this.onVisibilityChange}
                offset={{ top: 10 }}
                delayedCall
              >
                <CountUp end={this.state.didViewCountUp ? val.countNum : 0} />
              </VisibilitySensor>
            </h1>
            <h4 style={{ color: "#000", margin: 0 }}>{val.countTitle}</h4>
          </div>
        </div>
      );
    });

    return (
      <div>
        <div
          className="funfact-section section-space--inner--100 funfact-bg"
          style={{
            backgroundImage: "url('/assets/img/backgrounds/hakkımda7.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            paddingTop: "50px",
            paddingBottom: "50px",
          }}
        >
          <div className="container">
            <div className="row justify-content-center">{DataList}</div>
          </div>
        </div>
      </div>
    );
  }
}

export default Funfact;
