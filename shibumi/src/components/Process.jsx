// =
// Process.js - THE "FROM EARTH TO ART" SECTION
// =
// Shows an image on the left and text about the
// pottery-making process on the right.

function Process() {
  return (
    <section className="process" id="video">
      <div className="process-grid">
        {/* Left: Image of the pottery studio */}
        <div className="process-image">
          <img src="./images/video-bg.jpg" alt="Pottery studio" />
        </div>

        {/* Right: Text content */}
        <div className="process-content">
          <span className="section-tag">The Process</span>
          <h2 className="section-title">From Earth to Art</h2>
          <p>
            The journey of each Shibumi piece begins in the rich clay
            deposits of Shigaraki, Japan. Our artisans carefully select
            and prepare the clay, shaping it on traditional potter's
            wheels using techniques passed down through generations.
          </p>
          <p>
            After forming, each piece undergoes multiple firings at
            temperatures exceeding 1200°C. The final glaze application
            is where magic happens — unpredictable reactions create
            unique patterns that can never be exactly replicated.
          </p>
          <a href="#about" className="link-arrow">
            Meet Our Artisans <span className="arrow-icon" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Process;
