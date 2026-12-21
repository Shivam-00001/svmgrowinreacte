import SubHeader from '../components/SubHeader.jsx'
import { Link } from 'react-router-dom'

export default function WeddingVideoEdit() {
  return (
    <>
<SubHeader />
<section className="section">
    <div className="container">
    
<h1 className="section-title">Wedding &amp; Reels Video Editing</h1>

<p className="section-desc">
Professional wedding films, cinematic highlights, Instagram reels, YouTube shorts and creative video editing services.
</p>
<div className="project-intro">
  <img src="/assets/wed edit.webp" className="intro-img" alt="service image" />

  <div className="intro-content">
  <span className="project-badge">Featured Video Editing Project</span>

  <h2>Wedding, YouTube &amp; Social Media Video Editing</h2>

  <p>
    We provide professional video editing services for weddings,
    YouTube content, Instagram reels, promotional videos and
    cinematic storytelling projects.
  </p>

  <p>
    From raw footage to final delivery, every project is edited
    with modern transitions, color grading, sound enhancement,
    motion graphics and audience-focused storytelling.
  </p>

</div>
</div>


<div className="project-stats">

  <div className="stat-card">
    <h2>4K</h2>
    <p>Video Quality</p>
  </div>

  <div className="stat-card">
    <h2>100%</h2>
    <p>Client Satisfaction</p>
  </div>

  <div className="stat-card">
    <h2>24H</h2>
    <p>Fast Delivery</p>
  </div>

  <div className="stat-card">
    <h2>Pro</h2>
    <p>Editing Workflow</p>
  </div>

</div>



<div className="project-details">

  <h3>Video Editing Services</h3>

  <div className="poster-grid">

    <div className="poster-card">
      <h4>YouTube Videos</h4>
      <p>Long-form content editing with transitions and storytelling.</p>
    </div>

    <div className="poster-card">
      <h4>Instagram Reels</h4>
      <p>Short-form vertical videos optimized for engagement.</p>
    </div>

    <div className="poster-card">
      <h4>YouTube Shorts</h4>
      <p>Fast-paced edits designed to boost audience retention.</p>
    </div>

    <div className="poster-card">
      <h4>Wedding Highlights</h4>
      <p>Cinematic wedding teaser and highlight films.</p>
    </div>

    <div className="poster-card">
      <h4>Full Wedding Film</h4>
      <p>Complete event coverage with premium editing.</p>
    </div>

    <div className="poster-card">
      <h4>Product Promo Videos</h4>
      <p>Creative promotional videos for brands and businesses.</p>
    </div>

  </div>

</div>



<div className="project-details">

  <h3>Editing Workflow</h3>

  <div className="process-grid">

    <div className="process-card">
      <span>01</span>
      <h4>Footage Review</h4>
      <p>Sorting and selecting the best clips.</p>
    </div>

    <div className="process-card">
      <span>02</span>
      <h4>Story Building</h4>
      <p>Creating engaging storytelling and pacing.</p>
    </div>

    <div className="process-card">
      <span>03</span>
      <h4>Enhancement</h4>
      <p>Color grading, audio cleanup and motion graphics.</p>
    </div>

    <div className="process-card">
      <span>04</span>
      <h4>Final Delivery</h4>
      <p>High-quality exports for all platforms.</p>
    </div>

  </div>

</div>



<div className="project-details">

  <h3>Software &amp; Tools Used</h3>

  <div className="tech-stack">

    <span>Adobe Premiere Pro</span>
    <span>After Effects</span>
    <span>DaVinci Resolve</span>
    <span>Photoshop</span>
    <span>CapCut Pro</span>
    <span>Audition</span>
    <span>Color Grading</span>
    <span>Motion Graphics</span>
    <span>Visual Effects</span>
    <span>Audio Enhancement</span>
    <span>AI Tools</span>
    <span>4K Rendering</span>

  </div>

</div>



<div className="project-details">

  <h3>What Clients Receive</h3>

  <ul>
    <li>YouTube Long Form Videos</li>
    <li>YouTube Shorts</li>
    <li>Instagram Reels</li>
    <li>Wedding Highlight Films</li>
    <li>Full Wedding Video Edit</li>
    <li>Product Promo Videos</li>
    <li>Custom Motion Graphics</li>
    <li>High Resolution Export</li>
  </ul>

</div>



<div className="project-details">

  <h3>Why Choose Our Editing Services?</h3>

  <ul>
    <li>Professional Cinematic Editing</li>
    <li>Modern Transitions &amp; Effects</li>
    <li>Premium Color Grading</li>
    <li>Social Media Optimization</li>
    <li>Fast Turnaround Time</li>
    <li>Multi-Platform Delivery</li>
    <li>Creative Storytelling</li>
    <li>Dedicated Client Support</li>
  </ul>

</div>



<div className="testimonial">

  <h3>Client Feedback</h3>

  <p>
    "Amazing editing quality and professional workflow.
    The videos looked cinematic, engaging and perfectly
    optimized for YouTube, Instagram and wedding memories."
  </p>

  <h4>— Happy Client</h4>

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
