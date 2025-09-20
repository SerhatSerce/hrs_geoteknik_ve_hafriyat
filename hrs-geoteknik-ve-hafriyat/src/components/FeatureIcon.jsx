import React, { Component } from 'react';

class FeatureIcon extends Component {
  render() {
    return (
      <div
        className="breadcrumb-area breadcrumb-bg"
        style={{
          backgroundImage: `url(/assets/img/backgrounds/anasayfa.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '456px',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '75px',
        }}
      >
        <h1
          style={{
            color: '#fff',
            fontSize: '48px',
            fontWeight: 600,
            margin: 0,
          }}
        >
          HRS Geoteknik ve Hafriyat
        </h1>
      </div>
    );
  }
}

export default FeatureIcon;
