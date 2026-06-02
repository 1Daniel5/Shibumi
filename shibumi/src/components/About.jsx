// About.js - "OUR STORY" section
// Two rows: pic + text, then text (quote) + pic.
// Shows brand history and ideas.

function About() {
  return (
    <section className="about" id="about">
      {/* First row: Image left, text right */}
      <div className="about-section">
        <div className="about-image">
          <img src="./images/about-1.jpg" alt="Master potter at work" />
        </div>
        <div className="about-content">
          <span className="section-tag">Our Heritage</span>
          <h2 className="section-title">Rooted in Tradition</h2>
          <p>
            Shibumi Studio was founded in 1987 by master potter Kenji
            Yamamoto in the historic pottery town of Shigaraki, Japan.
            For over three decades, we have preserved the ancient
            techniques of Japanese ceramics while embracing contemporary
            design sensibilities.
          </p>
          <p>
            Our workshop sits at the foot of the Shigaraki mountains,
            where the local clay has been prized by potters for over
            700 years. This connection to place and tradition infuses
            every piece we create.
          </p>
        </div>
      </div>

      {/* Second row: Quote left, image right (reversed) */}
      <div className="about-section about-section-reverse">
        <div className="about-image">
          <img src="./images/about-2.jpg" alt="Glazing process" />
        </div>
        <div className="about-content about-content-quote">
          <span className="section-tag">Our Philosophy</span>
          <blockquote>
            <p>
              "Wabi-sabi is not about creating something perfect. It is
              about honoring the natural cycle of growth, decay, and
              the stories that time tells through objects."
            </p>
            <cite>— Kenji Yamamoto, Founder</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export default About;
