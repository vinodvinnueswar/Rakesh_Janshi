import React from "react";

const Location = () => {
  return (
    <section className="location-section">

      <div className="location-title">
        <h2>Wedding Venue</h2>
        <p>
          With the blessings of our families, we warmly invite you to join us
          at our wedding venue and be a part of this sacred celebration of
          love, tradition and togetherness.
        </p>
      </div>

      <div className="location-container">

        <div className="venue-details">
          <h3>Sri Lakshmi Kalyana Mandapam</h3>

          <p className="venue-address">
            MG Road, Near Temple Street,<br/>
            Vijayawada, Andhra Pradesh 520010
          </p>

          <p className="venue-date">
            📅 22 May 2026
          </p>

          <p className="venue-time">
            ⏰ Muhurtham: 6:30 AM
          </p>

        </div>

        <div className="map-container">

          <iframe
            title="Wedding Location"
            src="https://www.google.com/maps?q=vijayawada%20kalyana%20mandapam&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>

          <a
            className="map-button"
            href="https://maps.google.com/?q=Vijayawada+Kalyana+Mandapam"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Location on Google Maps
          </a>

        </div>

      </div>

    </section>
  );
};

export default Location;