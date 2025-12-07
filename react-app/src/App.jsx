import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userEmail, setUserEmail] = useState('')
  const [profileImage, setProfileImage] = useState(null)
  const [scrollPercentage, setScrollPercentage] = useState(0)
  const [progressBarColor, setProgressBarColor] = useState('white')
  const [showCircularLoader, setShowCircularLoader] = useState(true)

  // Helper function to split text into individual letters for animation
  const splitText = (text) => {
    return text.split('').map((letter, index) => (
      <span key={index}>{letter}</span>
    ))
  }

  useEffect(() => {
    let isScrolling = false
    let targetScrollY = 0
    let currentScrollY = window.scrollY
    let animationId = null

    const smoothScrollTo = () => {
      if (!isScrolling) return
      
      const diff = targetScrollY - currentScrollY
      const step = diff * 0.25 // Even faster scroll factor
      
      currentScrollY += step
      window.scrollTo(0, currentScrollY)
      
      if (Math.abs(diff) > 0.5) {
        animationId = requestAnimationFrame(smoothScrollTo)
      } else {
        window.scrollTo(0, targetScrollY)
        isScrolling = false
      }
    }

    const handleWheel = (e) => {
      e.preventDefault()
      
      const delta = e.deltaY
      const scrollAmount = delta * 0.55 // Even faster scroll amount (45% reduction)
      
      targetScrollY = Math.max(0, Math.min(
        document.documentElement.scrollHeight - window.innerHeight,
        currentScrollY + scrollAmount
      ))
      
      if (!isScrolling) {
        isScrolling = true
        smoothScrollTo()
      }
    }

    const handleScroll = () => {
      const scrollY = window.scrollY
      currentScrollY = scrollY
      targetScrollY = scrollY
      
      // Animate compliance dashboard based on scroll
      const dashboard = document.querySelector('.compliance-dashboard')
      if (dashboard) {
        const sectionTop = document.querySelector('.blur-section').offsetTop
        const sectionHeight = document.querySelector('.blur-section').offsetHeight
        const scrollProgress = Math.max(0, Math.min(1, (scrollY - sectionTop + window.innerHeight) / (sectionHeight + window.innerHeight)))
        
        if (scrollProgress > 0.1) {
          dashboard.style.opacity = Math.min(1, (scrollProgress - 0.1) * 2)
          dashboard.style.transform = `translateY(${50 * (1 - scrollProgress)}px)`
          
          // Animate letters filling in
          const letters = dashboard.querySelectorAll('span')
          letters.forEach((letter, index) => {
            const delay = index * 50
            const animationStart = 0.2 + (index * 0.01)
            if (scrollProgress > animationStart) {
              letter.style.animationDelay = `${delay}ms`
              letter.style.opacity = '1'
              letter.style.transform = 'translateY(0)'
            }
          })
        }
      }
      const heroContainer = document.querySelector('.hero-container')
      const heroHeight = heroContainer ? heroContainer.offsetHeight : 0
      
      // Calculate scroll percentage for entire page (0-100)
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight
      const percentage = Math.min(Math.round((scrollY / documentHeight) * 100), 100)
      setScrollPercentage(percentage)
      
      // Determine background color and set progress bar color
      const plantSection = document.querySelector('.plant-section')
      const plantSectionTop = plantSection ? plantSection.offsetTop : 0
      
      if (scrollY >= plantSectionTop - window.innerHeight / 2) {
        setProgressBarColor('black')
      } else {
        setProgressBarColor('white')
      }
      
      // Hide circular loader when hero page ends
      if (scrollY >= heroHeight - window.innerHeight) {
        setShowCircularLoader(false)
      } else {
        setShowCircularLoader(true)
      }
      
      if (heroContainer) {
        const phase1Threshold = window.innerHeight * 1.5
        const phase2Threshold = window.innerHeight * 3
        
        if (scrollY < phase1Threshold) {
          // Phase 1: Homepage image scrolls up (0% to -50%)
          const progress = scrollY / phase1Threshold
          const position = 50 - (progress * 100)
          heroContainer.style.backgroundPosition = `center ${position}%`
        } else if (scrollY < phase2Threshold) {
          // Phase 2: Homepage image scrolls back up smoothly (-50% back to 0%)
          const extraScroll = scrollY - phase1Threshold
          const phase2Progress = extraScroll / (phase2Threshold - phase1Threshold)
          const position = -50 + (phase2Progress * 50)
          heroContainer.style.backgroundPosition = `center ${position}%`
        } else {
          // Keep at final position
          heroContainer.style.backgroundPosition = `center 0%`
        }
      }
    }

    let ticking = false
    const smoothScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('scroll', handleScroll)
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [])

  const handleLogin = (email, image = null) => {
    setIsAuthenticated(true)
    setUserEmail(email)
    if (image) {
      setProfileImage(image)
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUserEmail('')
    setProfileImage(null)
  }

  return (
    <div className="app">
      <div className="hero-container">
        <Header 
          isAuthenticated={isAuthenticated} 
          userEmail={userEmail}
          profileImage={profileImage}
          onLogout={handleLogout}
          onLogin={handleLogin}
        />
        <Hero 
          isAuthenticated={isAuthenticated}
          onLogin={handleLogin}
          scrollPercentage={scrollPercentage}
          progressBarColor={progressBarColor}
          showCircularLoader={showCircularLoader}
        />
      </div>
      <div className="plant-section">
        <div className="plant-content">
          {/* Our Services content will go here */}
        </div>
        <div className="why-overlay">
          <div className="why-content-overlay">
            <h2 className="why-heading">why we did what we did</h2>
            <p className="why-text">
              CompliSource was created to bring clarity and cohesion to the highly fragmented world of multi-state regulatory compliance. Instead of forcing lenders and financial institutions to sift through scattered statutes and dense legal text, it delivers a single, authoritative hub of attorney-crafted, plain-language guidance across all U.S. jurisdictions. The platform combines comprehensive coverage, expert-curated summaries, multi-state comparison tools, and real-time updates to help organizations stay ahead of regulatory change with confidence. By standardizing compliance intelligence and making it accessible across entire teams, CompliSource transforms complex legal requirements into practical, actionable insights—empowering institutions to operate consistently, scale smoothly, and reduce compliance risk with elegance and efficiency.
            </p>
          </div>
        </div>
        <div className="symbol-container">
          <img src="/images/symbol.svg" alt="CompliSource Symbol" className="symbol-image" />
        </div>
      </div>
      <div className="blur-section">
        <div className="compliance-dashboard">
          <img src="/images/orange-waterc.svg" alt="Compliance Dashboard" className="dashboard-image" />
          <div className="dashboard-text">
            <h3 className="dashboard-title">{splitText("The Compliance Dashboard")}</h3>
            <p className="dashboard-description">
              {splitText("The central hub for your compliance runs: view scores, flagged transactions, and validation summaries with drill-down detail.")}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
