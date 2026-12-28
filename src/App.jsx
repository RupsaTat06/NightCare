import './App.css'

function App() {
  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">♡</span>
          <span>Night<span className="logo-highlight">Care</span></span>
        </div>

        <div className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#services">Explore</a>
          <a href="#about">About</a>
        </div>

        <button className="signin-btn">
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <span className="hero-tag">
            ☾ Care Beyond Business Hours
          </span>

          <h1>
            Healthcare essentials,
            <br />
            when you <span>need them.</span>
          </h1>

          <p className="hero-description">
            Find open pharmacies, clinics and essential
            supplies near you.
          </p>

          {/* Search Bar */}
          <div className="search-container">

            <div className="location-input">
              <span>📍</span>
              <input
                type="text"
                placeholder="Your location"
                aria-label="Your location"
              />
            </div>

            <div className="search-input">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search medicines, clinics, or supplies..."
                aria-label="Search healthcare services"
              />
            </div>

            <button className="search-btn">
              Find Availability →
            </button>

          </div>

        </div>

        {/* Hero Illustration */}
        <div className="hero-visual">
          <div className="hero-circle">
            <div className="medical-cross">+</div>
            <div className="hospital">
              <div className="hospital-roof"></div>
              <div className="hospital-body">
                <div className="hospital-sign">+</div>
                <div className="hospital-windows">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="hospital-door"></div>
              </div>
            </div>
            <p className="hero-message">
              A healthier community,
              <br /> together ♡
            </p>
          </div>
        </div>

      </section>

      {/* Explore Services Section */}
      <section className="services-section" id="services">

        <div className="section-heading">
          <h2>Explore Services</h2>
          <p>Quick access to essential healthcare</p>
        </div>

        <div className="services-container">

          {/* Pharmacy Card */}
          <div className="service-card">
            <div className="service-icon">💊</div>

            <div className="service-info">
              <h3>Pharmacies</h3>
              <p>Find nearby pharmacies</p>
            </div>

            <div className="service-arrow">→</div>
          </div>

          {/* Clinic Card */}
          <div className="service-card">
            <div className="service-icon">🩺</div>

            <div className="service-info">
              <h3>Clinics</h3>
              <p>Locate open clinics</p>
            </div>

            <div className="service-arrow">→</div>
          </div>

          {/* Diagnostic Lab Card */}
          <div className="service-card">
            <div className="service-icon">🔬</div>

            <div className="service-info">
              <h3>Diagnostic Labs</h3>
              <p>Check lab availability</p>
            </div>

            <div className="service-arrow">→</div>
          </div>

        </div>

      </section>

    </div>
  )
}

export default App
