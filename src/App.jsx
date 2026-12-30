import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import FacilityMap from './FacilityMap'
import './App.css'


function App() {
  const [facilities, setFacilities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [inventory, setInventory] = useState([])
  const [services, setServices] = useState([])

  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedFacility, setSelectedFacility] = useState(null)
  const [showUpdateForm, setShowUpdateForm] = useState(false)
  const [updateName, setUpdateName] = useState("")
  const [updateAvailability, setUpdateAvailability] = useState("")
  const [updateMessage, setUpdateMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [locationText, setLocationText] = useState("")
  const [userLocation, setUserLocation] = useState(null)
  const [searchQuery, setSearchQuery] = useState("")

  // Authentication states
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [showAuthModal, setShowAuthModal] = useState(false)

  const [authMode, setAuthMode] = useState("login")
  const [authEmail, setAuthEmail] = useState("")
  const [authPassword, setAuthPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [authMessage, setAuthMessage] = useState("")

  // Check authentication session
  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()

      setUser(session?.user ?? null)
      setAuthLoading(false)
    }

    getSession()

    // Listen for login and logout changes
    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null)
        setAuthLoading(false)
      })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  
  const handleSubmitUpdate = async () => {
    setUpdateMessage("")

    if (!user) {
      setUpdateMessage("Please sign in before submitting an update.")
      return
    }

    if (!selectedFacility) {
      setUpdateMessage("Please select a facility.")
      return
    }

    if (!updateName.trim() || !updateAvailability) {
      setUpdateMessage("Please enter a name and select availability.")
      return
    }

    if (updateName.trim().length < 2) {
      setUpdateMessage("Please enter at least 2 characters.")
      return
    }

    setIsSubmitting(true)

    try {
      const isPharmacy = selectedFacility.category === "Pharmacy"

      const tableName = isPharmacy
        ? "facility_inventory"
        : "facility_services"

      const fieldName = isPharmacy
        ? "item_name"
        : "service_name"

      // Check existing reports for this facility
      const { data: existingRecords, error: checkError } =
        await supabase
          .from(tableName)
          .select("*")
          .eq("facility_id", selectedFacility.id)
          .order("updated_at", { ascending: false })

      if (checkError) {
        throw checkError
      }

      // Find the latest report for this medicine or service
      const normalizeName = (name) =>
        name.trim().replace(/\s+/g, ' ').toLowerCase()

      const latestRecord = (existingRecords || []).find(
        record =>
          normalizeName(record[fieldName]) ===
          normalizeName(updateName)
      )

      // Prevent an identical consecutive update
      if (
        latestRecord &&
        latestRecord.availability === updateAvailability
      ) {
        setUpdateMessage(
          "This availability has already been reported. No duplicate update was submitted."
        )
        return
      }

      // Submit the new availability
      const { error } = await supabase
        .from(tableName)
        .insert({
          facility_id: selectedFacility.id,
          [fieldName]: updateName.trim(),
          availability: updateAvailability,
          verification_status: "Community-reported",
          reported_by: user.id
        })

      if (error) {
        throw error
      }

      // Refresh database records
      const { data, error: fetchError } = await supabase
        .from(tableName)
        .select("*")

      if (fetchError) {
        throw fetchError
      }

      if (isPharmacy) {
        setInventory(data || [])
      } else {
        setServices(data || [])
      }

      setUpdateMessage(
        "Availability update submitted successfully!"
      )

      setUpdateName("")
      setUpdateAvailability("")

    } catch (error) {
      console.error("Submission error:", error)

      if (!navigator.onLine) {
        setUpdateMessage(
          "You appear to be offline. Please check your internet connection."
        )
      } else {
        setUpdateMessage(
          "Unable to submit your update right now. Please try again."
        )
      }

    } finally {
      setIsSubmitting(false)
    }
  }

  // Handle user login and signup
  const handleAuth = async (event) => {
    event.preventDefault()
    setAuthMessage("")

    if (authMode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email: authEmail,
        password: authPassword,
        options: {
          emailRedirectTo: window.location.origin
        }
      })

      if (error) {
        setAuthMessage(error.message)
      } else if (data.user && data.session === null) {
        setAuthMessage(
          "Account created! Please check your email and confirm your account before logging in."
        )
      } else {
        setAuthMessage("Account created successfully!")
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: authEmail,
        password: authPassword
      })

      if (error) {
        setAuthMessage(error.message)
      } else {
        setAuthMessage("Login successful!")
      }
    }
  }

  // Handle user logout
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      setAuthMessage(error.message)
    } else {
      setAuthMessage("Logged out successfully.")
    }
  }

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.")
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude
        const longitude = position.coords.longitude

        setUserLocation({ latitude, longitude })

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
          )

          if (!response.ok) {
            throw new Error("Unable to retrieve address.")
          }

          const data = await response.json()

          setLocationText(
            data.display_name ||
            `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
          )

        } catch (error) {
          console.error("Address lookup error:", error.message)

          setLocationText(
            `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
          )
        }
      },
      (error) => {
        console.error("Location error:", error.message)
        alert(
          "Unable to detect your location. Please allow location access or enter it manually."
        )
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    )
  }

  // Resend email confirmation
  const handleResendConfirmation = async () => {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: authEmail
    })

    if (error) {
      setAuthMessage(error.message)
    } else {
      setAuthMessage("Confirmation email sent. Please check your inbox.")
    }
  }

  useEffect(() => {
    const fetchFacilities = async () => {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('facilities')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching facilities:', error.message)
        setError('Unable to load facilities. Please try again.')
      } else {
        setFacilities(data || [])
      }

      const [inventoryResult, servicesResult] = await Promise.all([
        supabase
          .from('facility_inventory')
          .select('*'),

        supabase
          .from('facility_services')
          .select('*')
      ])

      if (inventoryResult.error) {
        console.error('Error fetching inventory:', inventoryResult.error.message)
      } else {
        setInventory(inventoryResult.data || [])
      }

      if (servicesResult.error) {
        console.error('Error fetching services:', servicesResult.error.message)
      } else {
        setServices(servicesResult.data || [])
      }

      setLoading(false)
    }

    fetchFacilities()
  }, [])

  const filteredFacilities = facilities.filter((facility) => {
    const matchesCategory =
      activeCategory === "All" ||
      facility.category === activeCategory

    const query = searchQuery.trim().toLowerCase()

    const matchesFacility =
      !query ||
      [facility.name, facility.category, facility.area, facility.address]
        .some(value => value?.toLowerCase().includes(query))

    const matchesMedicine = inventory.some(
      item =>
        item.facility_id === facility.id &&
        item.item_name.toLowerCase().includes(query)
    )

    const matchesService = services.some(
      service =>
        service.facility_id === facility.id &&
        service.service_name.toLowerCase().includes(query)
    )

    return matchesCategory &&
      (!query || matchesFacility || matchesMedicine || matchesService)
  })

  
  const getFacilityInventory = (facilityId) => {
    const facilityItems = inventory.filter(
      item => item.facility_id === facilityId
    )

    const latestItems = new Map()

    facilityItems.forEach(item => {
      const key = item.item_name.trim().toLowerCase()
      const existing = latestItems.get(key)

      if (
        !existing ||
        new Date(item.updated_at) > new Date(existing.updated_at)
      ) {
        latestItems.set(key, item)
      }
    })

    return Array.from(latestItems.values())
  }
 
  const getFacilityServices = (facilityId) => {
    const facilityServices = services.filter(
      service => service.facility_id === facilityId
    )

    const latestServices = new Map()

    facilityServices.forEach(service => {
      const key = service.service_name.trim().toLowerCase()
      const existing = latestServices.get(key)

      if (
        !existing ||
        new Date(service.updated_at) > new Date(existing.updated_at)
      ) {
        latestServices.set(key, service)
      }
    })

    return Array.from(latestServices.values())
  }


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

        {authLoading ? (
          <button className="signin-btn" disabled>
            Checking...
          </button>
        ) : user ? (
          <button
            className="signin-btn"
            onClick={handleLogout}
          >
            Log Out
          </button>
        ) : (
          <button
            className="signin-btn"
            onClick={() => {
              setAuthMode("login")
              setAuthMessage("")
              setShowAuthModal(true)
            }}
          >
            Sign In
          </button>
        )}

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
                value={locationText}
                onChange={(event) => {
                  setLocationText(event.target.value)
                  setUserLocation(null)
                }}
              />
              <button
                className="detect-location-btn"
                type="button"
                onClick={handleDetectLocation}
                title="Use my current location"
              >
                Detect
              </button>
            </div>

            <div className="search-input">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search medicines, clinics, or supplies..."
                aria-label="Search healthcare services"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </div>

            <button
              className="search-btn"
              onClick={() => {
                setActiveCategory("All")
                document.getElementById("availability")?.scrollIntoView({
                  behavior: "smooth"
                })
              }}
            >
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
          <div
            className="service-card"
            onClick={() => {
              setActiveCategory("Pharmacy")
              document.getElementById("availability")?.scrollIntoView({
                behavior: "smooth"
              })
            }}
            role="button"
            tabIndex={0}
          >
            <div className="service-icon">💊</div>

            <div className="service-info">
              <h3>Pharmacies</h3>
              <p>Find nearby pharmacies</p>
            </div>

            <div className="service-arrow">→</div>
          </div>

          {/* Clinic Card */}
          <div
            className="service-card"
            onClick={() => {
              setActiveCategory("Clinic")
              document.getElementById("availability")?.scrollIntoView({
                behavior: "smooth"
              })
            }}
            role="button"
            tabIndex={0}
          >
            <div className="service-icon">🩺</div>

            <div className="service-info">
              <h3>Clinics</h3>
              <p>Locate open clinics</p>
            </div>

            <div className="service-arrow">→</div>
          </div>

          {/* Diagnostic Lab Card */}
          <div
            className="service-card"
            onClick={() => {
              setActiveCategory("Diagnostic Lab")
              document.getElementById("availability")?.scrollIntoView({
                behavior: "smooth"
              })
            }}
            role="button"
            tabIndex={0}
          >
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

          {loading ? (
            <p className="facility-message">Loading facilities...</p>
          ) : error ? (
            <p className="facility-message">{error}</p>
          ) : filteredFacilities.length === 0 ? (
            <p className="facility-message">
              No facilities found for this category.
            </p>
          ) : (
            filteredFacilities.map((facility) => (

            <div className="facility-card" key={facility.id}>

              <div className="facility-card-top">
                <span className="facility-category">
                  {facility.category}
                </span>

                <span className="opening-status status-unknown">
                  Status not reported
                </span>
              </div>

              <h3>{facility.name}</h3>

              <p className="facility-location">
                📍 {facility.area || facility.address}
              </p>

              <div className="availability-info">

                {facility.category === "Pharmacy" ? (

                  getFacilityInventory(facility.id).length > 0 ? (
                    <>
                      <strong className="availability-status availability-general">
                        Medicine Updates
                      </strong>

                      {getFacilityInventory(facility.id).map(item => (
                        <p key={item.id}>
                          <strong>{item.item_name}:</strong>{" "}
                          <span className={`availability-badge ${item.availability
                            .toLowerCase()
                            .replace(/\s+/g, '-')}`}>
                            {item.availability}
                          </span>
                        </p>
                      ))}
                    </>
                  ) : (
                    <>
                      <strong className="availability-status availability-general">
                        Availability not reported
                      </strong>
                      <p>No medicine updates have been submitted yet.</p>
                    </>
                  )

                ) : (

                  getFacilityServices(facility.id).length > 0 ? (
                    <>
                      <strong className="availability-status availability-general">
                        Service Updates
                      </strong>

                      {getFacilityServices(facility.id).map(service => (
                        <p key={service.id}>
                          <strong>{service.service_name}:</strong>{" "}
                          <span className={`availability-badge ${service.availability
                            .toLowerCase()
                            .replace(/\s+/g, '-')}`}>
                            {service.availability}
                          </span>
                        </p>
                      ))}
                    </>
                  ) : (
                    <>
                      <strong className="availability-status availability-general">
                        Availability not reported
                      </strong>
                      <p>No service updates have been submitted yet.</p>
                    </>
                  )

                )}

              </div>

              <div className="facility-card-footer">
                <span>Demo record · Not verified</span>
                <button
                  className="view-details-btn"
                  onClick={() => setSelectedFacility(facility)}
                >
                  View details →
                </button>
              </div>

            </div>
          )))}

        </div>

      </section>
      
      {/* Interactive Map Section */}
      <FacilityMap facilities={facilities} />

      
      {/* About Section */}
      <section className="about-section" id="about">

        <div className="about-content">
          <span className="about-label">ABOUT NIGHTCARE</span>

          <h2>
            Healthcare Access Shouldn't End After Hours.
          </h2>

          <p>
            NightCare is a community-driven healthcare availability
            platform designed to help people discover nearby pharmacies,
            clinics and diagnostic labs, especially when they need
            essential healthcare services beyond regular hours.
          </p>

          <p>
            Our goal is to make healthcare access simpler by bringing
            facility information and community-reported availability
            together in one place.
          </p>

          <p>
            Availability updates are labelled according to their
            verification status, helping users make more informed
            decisions before visiting a facility.
          </p>
        </div>

      </section>


      {/* Facility Details Popup */}
      {selectedFacility && (
        <div
          className="modal-overlay"
          onClick={() => {
            setSelectedFacility(null)
            setShowUpdateForm(false)
            setUpdateName("")
            setUpdateAvailability("")
            setUpdateMessage("")
          }}
        >

          <div
            className="facility-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => {
                setSelectedFacility(null)
                setShowUpdateForm(false)
                setUpdateName("")
                setUpdateAvailability("")
                setUpdateMessage("")
              }}
            >
              ×
            </button>

            <span className="facility-category">
              {selectedFacility.category}
            </span>

            <h2>{selectedFacility.name}</h2>

            <p className="modal-location">
              📍 {selectedFacility.area || selectedFacility.address}
            </p>

            <div className="modal-detail">
              <strong>Opening Status</strong>
              <p>Status not reported</p>
            </div>

            <div className="modal-detail">
              <strong>Medicine Availability</strong>

              {selectedFacility.category === "Pharmacy" ? (
                getFacilityInventory(selectedFacility.id).length > 0 ? (
                  getFacilityInventory(selectedFacility.id).map(item => (
                    <div key={item.id}>
                      <p>
                        <strong>{item.item_name}</strong>
                      </p>
                      <p>{item.availability}</p>
                      <small>
                        {item.verification_status} ·{" "}
                        {new Date(item.updated_at).toLocaleString()}
                      </small>
                    </div>
                  ))
                ) : (
                  <p>No medicine availability updates reported yet.</p>
                )
              ) : (
                <p>Medicine inventory is not applicable to this facility.</p>
              )}
            </div>

            <div className="modal-detail">
              <strong>Service Availability</strong>

              {selectedFacility.category !== "Pharmacy" ? (
                getFacilityServices(selectedFacility.id).length > 0 ? (
                  getFacilityServices(selectedFacility.id).map(service => (
                    <div key={service.id}>
                      <p>
                        <strong>{service.service_name}</strong>
                      </p>

                      <p>{service.availability}</p>

                      <small>
                        {service.verification_status} ·{" "}
                        {new Date(service.updated_at).toLocaleString()}
                      </small>
                    </div>
                  ))
                ) : (
                  <p>No service availability updates reported yet.</p>
                )
              ) : (
                <p>Service availability is not applicable to this facility.</p>
              )}
            </div>

            {selectedFacility.phone && (
              <div className="modal-detail">
                <strong>Contact Number</strong>
                <p>{selectedFacility.phone}</p>
              </div>
            )}

            <button
              className="view-details-btn"
              onClick={() => {
                if (!user) {
                  setAuthMode("login")
                  setAuthMessage("Please sign in to submit availability updates.")
                  setShowAuthModal(true)
                } else {
                  setUpdateMessage("")
                  setShowUpdateForm(true)
                }
              }}
            >
              Update Availability
            </button>

            {showUpdateForm && (
              <div className="modal-detail update-form">

                <h3>Submit an Availability Update</h3>

                <label>
                  {selectedFacility.category === "Pharmacy"
                    ? "Medicine Name"
                    : "Service Name"}
                </label>

                <p className="character-counter">
                  {updateName.length}/80 characters
                </p>

                <input
                  type="text"
                  maxLength={80}
                  value={updateName}
                  onChange={(event) => setUpdateName(event.target.value)}
                  placeholder={
                    selectedFacility.category === "Pharmacy"
                      ? "e.g. Paracetamol"
                      : "e.g. General Consultation"
                  }
                />

                <label>Availability</label>

                <select
                  value={updateAvailability}
                  onChange={(event) => setUpdateAvailability(event.target.value.replace(/\s{2,}/g, ' '))}
                >
                  <option value="">Select availability</option>

                  {selectedFacility.category === "Pharmacy" ? (
                    <>
                      <option value="In Stock">In Stock</option>
                      <option value="Low Stock">Low Stock</option>
                      <option value="Out of Stock">Out of Stock</option>
                      <option value="Unknown">Unknown</option>
                    </>
                  ) : (
                    <>
                      <option value="Available">Available</option>
                      <option value="Limited">Limited</option>
                      <option value="Unavailable">Unavailable</option>
                      <option value="Unknown">Unknown</option>
                    </>
                  )}
                </select>

                
                <button
                  className="view-details-btn"
                  onClick={handleSubmitUpdate}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Please wait..." : "Submit Update"}
                </button>


                {updateMessage && (
                  <p>{updateMessage}</p>
                )}

              </div>
            )}

            <p className="modal-disclaimer">
              Demo data · Not verified. Please confirm availability directly
              with the facility before visiting.
            </p>

          </div>

        </div>
      )}

      {/* Authentication Popup */}
      {showAuthModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowAuthModal(false)}
        >
          <div
            className="facility-modal auth-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowAuthModal(false)}
            >
              ×
            </button>

            <h2>
              {authMode === "login" ? "Welcome Back" : "Create Account"}
            </h2>

            <p>
              {authMode === "login"
                ? "Login to submit availability updates."
                : "Create your NightCare account."}
            </p>

            <form onSubmit={handleAuth} className="update-form">
              <label>Email Address</label>

              <input
                type="email"
                value={authEmail}
                onChange={(event) => setAuthEmail(event.target.value)}
                placeholder="Enter your email"
                required
              />

              <label>Password</label>

              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  value={authPassword}
                  onChange={(event) => setAuthPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  minLength={6}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <button type="submit" className="view-details-btn">
                {authMode === "login" ? "Login" : "Sign Up"}
              </button>

              {authMessage && <p>{authMessage}</p>}
              {authMode === "login" && (
                <button
                  type="button"
                  className="auth-switch-btn"
                  onClick={handleResendConfirmation}
                >
                  Resend Confirmation Email
                </button>
              )}
            </form>

            <p>
              {authMode === "login"
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                className="auth-switch-btn"
                onClick={() => {
                  setAuthMode(authMode === "login" ? "signup" : "login")
                  setAuthMessage("")
                }}
              >
                {authMode === "login" ? "Sign Up" : "Login"}
              </button>
            </p>
          </div>
        </div>
      )}

    </div>
  )
}

export default App
