import { useState, useEffect } from 'react'
import './Hero.css'

function Hero({ isAuthenticated, onLogin, scrollPercentage = 0, progressBarColor = 'white', showCircularLoader = true }) {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [gstin, setGstin] = useState('')
  const [businessAddress, setBusinessAddress] = useState('')
  const [profileImage, setProfileImage] = useState(null)
  const [isSignUp, setIsSignUp] = useState(true)
  const [countingNumber, setCountingNumber] = useState(0)

  // Calculate loader percentage based on scroll position (15-25% range)
  const loaderPercentage = scrollPercentage >= 15 && scrollPercentage <= 25 
    ? Math.min(Math.round(((scrollPercentage - 15) / (25 - 15)) * 99), 99)
    : scrollPercentage > 25 && scrollPercentage <= 27 ? 99
    : 0
    
  // Determine loader position (left or right)
  const loaderPosition = scrollPercentage >= 20 ? 'left' : 'right'
  
  // Show counting animation after loader disappears (27-50% range)
  const showCounting = scrollPercentage > 27 && scrollPercentage <= 50
  
  // Animate counting from 0 to 5
  useEffect(() => {
    if (showCounting) {
      const targetNumber = Math.min(Math.round(((scrollPercentage - 27) / 23) * 5), 5)
      setCountingNumber(targetNumber)
    } else {
      setCountingNumber(0)
    }
  }, [scrollPercentage, showCounting])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfileImage(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleTakePhoto = () => {
    // This would trigger camera access in a real app
    alert('Camera functionality would be implemented here')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isSignUp && password !== confirmPassword) {
      alert('Passwords do not match!')
      return
    }
    if (email) {
      onLogin(email, profileImage)
      setShowLoginModal(false)
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setFullName('')
      setPhone('')
      setAddress('')
      setGstin('')
      setBusinessAddress('')
      setProfileImage(null)
    }
  }

  const toggleAuthMode = () => {
    const modalContent = document.querySelector('.modal-content')
    if (modalContent) {
      modalContent.style.opacity = '0'
      setTimeout(() => {
        setIsSignUp(!isSignUp)
        modalContent.style.opacity = '1'
      }, 300)
    }
  }

  return (
    <>
      <main className="hero-section">
        <h1 className="brand-name">Complisource</h1>
        <p className="tagline">Get your compliance authenticated within seconds</p>
        
        {!isAuthenticated ? (
          <button 
            className="cta-button"
            onClick={() => setShowLoginModal(true)}
          >
            Get Started
          </button>
        ) : (
          <div className="authenticated-buttons">
            <button className="cta-button" onClick={() => window.location.href = '#dashboard'}>
              Go to Dashboard
            </button>
            <button className="cta-button secondary" onClick={() => window.location.href = '#about'}>
              About Us
            </button>
          </div>
        )}
        
        <div className="loading-percentage" style={{ color: progressBarColor }}>
          <div className="percentage-number" style={{ color: progressBarColor }}>{scrollPercentage}%</div>
          <div className="loading-bar" style={{ background: `rgba(${progressBarColor === 'white' ? '255, 255, 255' : '0, 0, 0'}, 0.2)` }}>
            <div className="loading-progress" style={{ 
              width: `${scrollPercentage}%`,
              background: progressBarColor === 'white' ? 'linear-gradient(to right, #ffffff, #888888)' : 'linear-gradient(to right, #000000, #444444)'
            }}></div>
          </div>
        </div>
        
        {scrollPercentage >= 15 && scrollPercentage <= 27 && (
          <>
            {/* Right side loader (15-19%) */}
            {scrollPercentage <= 19 && (
              <div 
                className="circular-loader" 
                style={{ 
                  opacity: scrollPercentage <= 19 ? (scrollPercentage <= 18 ? (scrollPercentage - 15) / 3 : 1 - ((scrollPercentage - 18) / 1)) : 0,
                  right: '8rem',
                  left: 'auto',
                  transform: `translateY(-50%) scale(1)`,
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                <svg className="loader-svg" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" className="loader-circle"></circle>
                  <circle cx="50" cy="50" r="40" className="loader-progress" style={{
                    strokeDashoffset: 251.2 - (251.2 * loaderPercentage / 100)
                  }}></circle>
                </svg>
                <div className="loader-percentage">{loaderPercentage}%</div>
              </div>
            )}
            
            {/* Left side loader (19-27%) */}
            {scrollPercentage >= 18 && (
              <div 
                className="circular-loader" 
                style={{ 
                  opacity: scrollPercentage <= 20 ? (scrollPercentage <= 19 ? ((scrollPercentage - 18) / 1) : 1) : scrollPercentage <= 25 ? 1 : (27 - scrollPercentage) / 2,
                  right: 'auto',
                  left: '8rem',
                  transform: `translateY(-50%) scale(${scrollPercentage <= 19 ? 1 : 1 + ((scrollPercentage - 19) / 8) * 0.5})`,
                  transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                <svg className="loader-svg" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" className="loader-circle"></circle>
                  <circle cx="50" cy="50" r="40" className="loader-progress" style={{
                    strokeDashoffset: 251.2 - (251.2 * loaderPercentage / 100)
                  }}></circle>
                </svg>
                <div className="loader-percentage">{loaderPercentage}%</div>
              </div>
            )}
          </>
        )}
        
        {scrollPercentage >= 18 && scrollPercentage <= 30 && (
          <div 
            className="pinestripe-text"
            style={{ 
              opacity: scrollPercentage <= 20 ? (scrollPercentage - 18) / 2 : scrollPercentage <= 28 ? 1 : (30 - scrollPercentage) / 2,
              transform: `translateY(${scrollPercentage <= 20 ? 20 - (scrollPercentage - 18) * 10 : scrollPercentage <= 28 ? 0 : (scrollPercentage - 28) * 10}px)`
            }}
          >
            our models have better performance out there
          </div>
        )}
        
        {showCounting && (
          <div className="counting-animation" style={{ opacity: (scrollPercentage - 35) / 5 }}>
            <div className="counting-number">{countingNumber}</div>
          </div>
        )}
        
        {scrollPercentage > 40 && scrollPercentage <= 60 && (
          <div className="scroll-text" style={{ opacity: Math.min((scrollPercentage - 40) / 20, 1) }}>
            <p>Get your compliance audited now within just a reach of a click away,</p>
            <p>it's that simple, try it</p>
          </div>
        )}
        
        <div className="bottom-left-branding">
          <img src="/images/symbol.svg" alt="Symbol" className="vector-symbol" />
          <span className="branding-text">Complisource</span>
        </div>
      </main>

      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div 
            className={`modal-content ${isSignUp ? 'signup-mode' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-decorative-border"></div>
            <div 
              className="modal-image-section"
              style={{
                backgroundImage: isSignUp 
                  ? 'url(/images/black-green-flower.png)' 
                  : 'url(/images/black-blue-flower.png)'
              }}
            ></div>
            <div className="modal-form-section">
              <button className="close-modal" onClick={() => setShowLoginModal(false)}>×</button>
              <h2>{isSignUp ? 'Sign Up' : 'Log In'}</h2>
              
              {isSignUp && (
                <div className="profile-picture-upload">
                  <div className="profile-picture-frame">
                    {profileImage ? (
                      <img src={profileImage} alt="Profile" className="profile-preview" />
                    ) : (
                      <div className="profile-placeholder">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M20.5899 22C20.5899 18.13 16.7399 15 11.9999 15C7.25991 15 3.40991 18.13 3.40991 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="profile-upload-buttons">
                    <label htmlFor="upload-photo" className="upload-btn">
                      Upload
                      <input 
                        id="upload-photo" 
                        type="file" 
                        accept="image/*" 
                        onChange={handleImageChange}
                        style={{ display: 'none' }}
                      />
                    </label>
                    <button type="button" className="upload-btn" onClick={handleTakePhoto}>
                      Camera
                    </button>
                  </div>
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                {isSignUp && (
                  <>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                    <input
                      type="text"
                      placeholder="Address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                    <input
                      type="text"
                      placeholder="GSTIN"
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value)}
                    />
                    <input
                      type="text"
                      placeholder="Business Address"
                      value={businessAddress}
                      onChange={(e) => setBusinessAddress(e.target.value)}
                    />
                  </>
                )}
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                {isSignUp && (
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                )}
                <button type="submit" className="submit-button">
                  {isSignUp ? 'Sign Up' : 'Log In'}
                </button>
              </form>
              <p className="toggle-auth">
                {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                <span onClick={toggleAuthMode}>
                  {isSignUp ? 'Log In' : 'Sign Up'}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Hero
