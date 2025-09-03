import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// SEO and Performance optimizations
const initializeApp = () => {
  // Add structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "HunterDigital.tv",
    "alternateName": "Hunter Digital",
    "url": "https://hunterdigital.tv",
    "logo": "https://hunterdigital.tv/images/logo.png",
    "sameAs": [
      "https://facebook.com/hunterdigitaltv",
      "https://twitter.com/hunterdigitaltv",
      "https://instagram.com/hunterdigitaltv",
      "https://linkedin.com/company/hunterdigital-tv"
    ],
    "description": "Professional music distribution, digital marketing, and artist development services. Comprehensive digital media solutions for musicians and content creators.",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-555-123-4567",
      "contactType": "customer service",
      "email": "hello@hunterdigital.tv",
      "availableLanguage": ["English"]
    },
    "foundingDate": "2024",
    "industry": "Digital Media Services",
    "slogan": "Your Digital Music Partner"
  }

  // Add structured data to head
  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify(structuredData)
  document.head.appendChild(script)

  // Add service schema
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Digital Music Services",
    "provider": {
      "@type": "Organization",
      "name": "HunterDigital.tv"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Digital Music Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Music Distribution",
            "description": "Global digital music distribution to all major streaming platforms"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service", 
            "name": "Digital Marketing",
            "description": "Professional digital marketing campaigns for musicians and artists"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Artist Development", 
            "description": "Comprehensive artist development and career guidance services"
          }
        }
      ]
    }
  }

  const serviceScript = document.createElement('script')
  serviceScript.type = 'application/ld+json'
  serviceScript.textContent = JSON.stringify(serviceSchema)
  document.head.appendChild(serviceScript)

  // Performance monitoring
  if ('performance' in window && 'observe' in PerformanceObserver.prototype) {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'largest-contentful-paint') {
          console.log('LCP:', entry.startTime)
        }
        if (entry.entryType === 'first-input') {
          console.log('FID:', entry.processingStart - entry.startTime)
        }
      }
    })
    
    observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input'] })
  }

  console.log('🎵 HunterDigital.tv React App initialized!')
}

// Initialize and render the app
initializeApp()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)