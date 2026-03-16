import React from "react";

const Gallery = () => {
  return (
    <section className="gallerySection">

      <h2 className="galleryTitle">Our Beautiful Moments</h2>

      <div className="polaroidContainer">

        <div className="polaroid p1">
          <img src="/images/Img5.png" alt="memory"/>
          <p>Our First Smile</p>
        </div>

        <div className="polaroid p2">
          <img src="/images/Img2.png" alt="memory"/>
          <p>A Perfect Day</p>
        </div>

        <div className="polaroid p3">
          <img src="/images/Img3.png" alt="memory"/>
          <p>Forever Together</p>
        </div>

        <div className="polaroid p4">
          <img src="/images/Img4.png" alt="memory"/>
          <p>Our Journey</p>
        </div>

        <div className="polaroid p5">
          <img src="/images/Img6.png" alt="memory"/>
          <p>Love & Happiness</p>
        </div>

      </div>

    </section>
  );
};

export default Gallery;