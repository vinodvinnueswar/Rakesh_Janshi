import React from "react";

const OurStory = () => {
  return (
    <section className="storySection">

      <h2 className="storyTitle">Our Story</h2>

      <div className="timeline">

        <div className="storyItem">
          <img src="/images/Img1.png" alt="first meeting"/>
          <div className="storyText">
            <h3>First Meeting</h3>
            <p>
              It all began with a beautiful moment when our paths crossed.
              A simple hello turned into a friendship that would change our lives forever.
            </p>
          </div>
        </div>

        <div className="storyItem reverse">
          <img src="/images/Img3.png" alt="love grows"/>
          <div className="storyText">
            <h3>Falling in Love</h3>
            <p>
              With time, laughter, and countless memories, our bond grew stronger.
              Love blossomed in the most wonderful way.
            </p>
          </div>
        </div>

        <div className="storyItem">
          <img src="/images/Img2.png" alt="engagement"/>
          <div className="storyText">
            <h3>The Proposal</h3>
            <p>
              A magical moment where two hearts promised forever.
              A memory we will cherish for the rest of our lives.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
};

export default OurStory;