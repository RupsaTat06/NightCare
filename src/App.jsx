import { useState } from 'react'
import FacilityMap from './FacilityMap'
import './App.css'

const facilities = [
  {
    id: 1,
    name: "CityCare Pharmacy",
    category: "Pharmacy",
    location: "Central Avenue",
    distance: "1.2 km",
    openingStatus: "Open Now",
    availability: "In Stock",
    availabilityDetail: "Essential medicines available",
    updated: "Demo data · Not verified"
  },
  {
    id: 2,
    name: "Wellness Family Clinic",
    category: "Clinic",
    location: "Park Street",
    distance: "2.0 km",
    openingStatus: "Open Now",
    availability: "Walk-ins Available",
    availabilityDetail: "Consultations currently available",
    updated: "Demo data · Not verified"
  },
  {
    id: 3,
    name: "HealthScan Diagnostics",
    category: "Diagnostic Lab",
    location: "Lake Road",
    distance: "2.5 km",
    openingStatus: "Closed",
    availability: "Appointments Available",
    availabilityDetail: "Appointments can be requested",
    updated: "Demo data · Not verified"
  }
]

function App() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedFacility, setSelectedFacility] = useState(null)

  const filteredFacilities =
    activeCategory === "All"
      ? facilities
      : facilities.filter(
          facility => facility.category === activeCategory
        )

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


      {/* Nearby Availability Section */}
      <section className="availability-section" id="availability">

        <div className="section-heading">
          <h2>Nearby Healthcare Availability</h2>
          <p>Discover healthcare facilities and essential services near you.</p>
        </div>

        {/* Category Filters */}
        <div className="category-filters">
          {["All", "Pharmacy", "Clinic", "Diagnostic Lab"].map(category => (
            <button
              key={category}
              className={`filter-btn ${
                activeCategory === category ? "active-filter" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category === "All" ? "All Facilities" : category}
            </button>
          ))}
        </div>

        {/* Facility Cards */}
        <div className="facilities-container">

          {filteredFacilities.map(facility => (
            <div className="facility-card" key={facility.id}>

              <div className="facility-card-top">
                <span className="facility-category">
                  {facility.category}
                </span>

                <span
                  className={`opening-status ${
                    facility.openingStatus === "Open Now"
                      ? "status-open"
                      : "status-closed"
                  }`}
                >
                  {facility.openingStatus}
                </span>
              </div>

              <h3>{facility.name}</h3>

              <p className="facility-location">
                📍 {facility.location} · {facility.distance}
              </p>

              <div className="availability-info">
                <strong
                  className={`availability-status ${
                    facility.availability === "In Stock"
                      ? "availability-in-stock"
                      : facility.availability === "Out of Stock"
                      ? "availability-out-stock"
                      : "availability-general"
                  }`}
                >
                  {facility.availability}
                </strong>
   
                <p>{facility.availabilityDetail}</p>
              </div>

              <div className="facility-card-footer">
                <span>{facility.updated}</span>
                <button
                  className="view-details-btn"
                  onClick={() => setSelectedFacility(facility)}
                >
                  View details →
                </button>
              </div>

            </div>
          ))}

        </div>

      </section>
      
      {/* Interactive Map Section */}
      <FacilityMap facilities={facilities} />

      {/* Facility Details Popup */}
      {selectedFacility && (
        <div className="modal-overlay" onClick={() => setSelectedFacility(null)}>

          <div
            className="facility-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setSelectedFacility(null)}
            >
              ×
            </button>

            <span className="facility-category">
              {selectedFacility.category}
            </span>

            <h2>{selectedFacility.name}</h2>

            <p className="modal-location">
              📍 {selectedFacility.location} · {selectedFacility.distance}
            </p>

            <div className="modal-detail">
              <strong>Opening Status</strong>
              <p>{selectedFacility.openingStatus}</p>
            </div>

            <div className="modal-detail">
              <strong>Availability</strong>
              <p>{selectedFacility.availability}</p>
              <small>{selectedFacility.availabilityDetail}</small>
            </div>

            <p className="modal-disclaimer">
              Demo data · Not verified. Please confirm availability directly
              with the facility before visiting.
            </p>

          </div>

        </div>
      )}

    </div>
  )
}

export default App
