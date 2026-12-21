import SubHeader from '../components/SubHeader.jsx'
import { Link } from 'react-router-dom'

export default function PhotoFramingPrinting() {
  return (
    <>
<SubHeader />
<section className="section">
    <div className="container">

      <h1 className="section-title">Photo Framing &amp; Printing</h1>

      <p className="section-desc">
        Premium photo framing and high-quality printing services designed to preserve memories,
        showcase artwork, certificates, posters and decorative displays with professional finishing.
      </p>

      
      <div className="project-gallery">
        <div className="ph"></div>
        <div className="ph"></div>
        <div className="ph"></div>
      </div>

      
      <div className="project-details">
        <h3>Key Features</h3>

        <ul>
          <li>Premium Photo Printing</li>
          <li>Custom Frame Designs</li>
          <li>Glossy &amp; Matte Finishing</li>
          <li>Certificate &amp; Artwork Framing</li>
          <li>Large Format Printing Solutions</li>
        </ul>
      </div>

      
      <div className="project-intro">
  <img src="/assets/Photo Framing & Printing.jpg" className="intro-img" alt="service image" />

  <div className="intro-content">
        <span className="project-badge">
          Featured Printing &amp; Framing Project
        </span>

        <h2>Transforming Memories Into Timeless Displays</h2>

        <p>
          Our Photo Framing &amp; Printing service combines premium print quality
          with elegant framing solutions to create visually stunning displays
          for homes, offices, events and commercial spaces.
        </p>

        <p>
          From personal photographs and certificates to posters, artwork and
          decorative wall frames, every project is produced with attention to
          detail and professional craftsmanship.
        </p>

      </div>
      </div>
      
      <div className="project-stats">

        <div className="stat-card">
          <h2>HD</h2>
          <p>Print Quality</p>
        </div>

        <div className="stat-card">
          <h2>100+</h2>
          <p>Frame Designs</p>
        </div>

        <div className="stat-card">
          <h2>24H</h2>
          <p>Fast Delivery</p>
        </div>

        <div className="stat-card">
          <h2>Premium</h2>
          <p>Material Quality</p>
        </div>

      </div>

      
      <div className="project-details">

        <h3>Printing &amp; Framing Process</h3>

        <div className="process-grid">

          <div className="process-card">
            <span>01</span>
            <h4>Design Review</h4>
            <p>Checking image quality and print requirements.</p>
          </div>

          <div className="process-card">
            <span>02</span>
            <h4>Printing</h4>
            <p>High-resolution printing using premium materials.</p>
          </div>

          <div className="process-card">
            <span>03</span>
            <h4>Framing</h4>
            <p>Professional frame fitting and finishing.</p>
          </div>

          <div className="process-card">
            <span>04</span>
            <h4>Delivery</h4>
            <p>Safe packaging and customer delivery.</p>
          </div>

        </div>

      </div>

      
      <div className="project-details">

        <h3>Products Available</h3>

        <div className="poster-grid">

          <div className="poster-card">
            <h4>Photo Frames</h4>
            <p>Custom Photo Framing</p>
          </div>

          <div className="poster-card">
            <h4>Certificate Frames</h4>
            <p>Professional Certificate Display</p>
          </div>

          <div className="poster-card">
            <h4>Canvas Prints</h4>
            <p>Premium Decorative Wall Art</p>
          </div>

          <div className="poster-card">
            <h4>Poster Prints</h4>
            <p>High Quality Poster Printing</p>
          </div>

          <div className="poster-card">
            <h4>Artwork Frames</h4>
            <p>Modern &amp; Classic Designs</p>
          </div>

          <div className="poster-card">
            <h4>Custom Orders</h4>
            <p>Any Size Available</p>
          </div>

        </div>

      </div>

      
      <div className="project-details">

        <h3>Popular Frame Sizes</h3>

        <div className="poster-grid">

          <div className="poster-card">
            <h4>8 × 10 Inch</h4>
            <p>Standard Photo Frame</p>
          </div>

          <div className="poster-card">
            <h4>12 × 18 Inch</h4>
            <p>Portrait Frame</p>
          </div>

          <div className="poster-card">
            <h4>16 × 20 Inch</h4>
            <p>Premium Display Frame</p>
          </div>

          <div className="poster-card">
            <h4>18 × 24 Inch</h4>
            <p>Poster Frame</p>
          </div>

          <div className="poster-card">
            <h4>24 × 36 Inch</h4>
            <p>Large Wall Display</p>
          </div>

          <div className="poster-card">
            <h4>Custom Size</h4>
            <p>Available On Request</p>
          </div>

        </div>

      </div>

      
      <div className="project-details">

        <h3>Materials &amp; Equipment Used</h3>

        <div className="tech-stack">

          <span>Photo Paper</span>
          <span>Glossy Prints</span>
          <span>Matte Prints</span>
          <span>Canvas Printing</span>
          <span>Wooden Frames</span>
          <span>Metal Frames</span>
          <span>Acrylic Frames</span>
          <span>UV Printing</span>
          <span>Lamination</span>
          <span>Color Calibration</span>
          <span>Premium Finishing</span>
          <span>Custom Design</span>

        </div>

      </div>

      
      <div className="project-details">

        <h3>Services Included</h3>

        <ul>
          <li>Photo Printing</li>
          <li>Photo Framing</li>
          <li>Certificate Framing</li>
          <li>Canvas Printing</li>
          <li>Poster Printing</li>
          <li>Wall Decor Solutions</li>
          <li>Lamination Services</li>
          <li>Custom Size Orders</li>
        </ul>

      </div>

      
      <div className="testimonial">

        <h3>Client Feedback</h3>

        <p>
          "The print quality and framing work were outstanding. The final
          product exceeded our expectations and perfectly showcased our
          memories and artwork."
        </p>

        <h4>— Happy Customer</h4>

      </div>

      

      <div style={{ marginTop: '2rem' }}>
        <Link to="/#portfolio" className="btn primary">← Back to Portfolio</Link>
      </div>
    </div>
  </section>
<footer className="footer">
    <div className="container">
      <p>© 2025 SVM GroWin. All rights reserved.</p>
    </div>
  </footer>
    </>
  )
}
