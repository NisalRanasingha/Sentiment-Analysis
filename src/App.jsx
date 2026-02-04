import { useState, useEffect } from 'react'
import './App.css'
import Home from './components/Home'
import BiLSTM from './components/BiLSTM'
import DistilBERT from './components/DistilBERT'
import HybridModel from './components/HybridModel'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Detect scroll position and update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'bilstm', 'distilbert', 'hybrid']
      let currentSection = 'home'

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= window.innerHeight / 2) {
            currentSection = sectionId
          }
        }
      }

      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">Singlish Sentiment Analysis</h1>
          <ul className="nav-menu">
            <li>
              <a 
                href="#home" 
                onClick={(e) => { e.preventDefault(); scrollToSection('home') }}
                className={activeSection === 'home' ? 'active' : ''}
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="#bilstm" 
                onClick={(e) => { e.preventDefault(); scrollToSection('bilstm') }}
                className={activeSection === 'bilstm' ? 'active' : ''}
              >
                BiLSTM
              </a>
            </li>
            <li>
              <a 
                href="#distilbert" 
                onClick={(e) => { e.preventDefault(); scrollToSection('distilbert') }}
                className={activeSection === 'distilbert' ? 'active' : ''}
              >
                DistilBERT
              </a>
            </li>
            <li>
              <a 
                href="#hybrid" 
                onClick={(e) => { e.preventDefault(); scrollToSection('hybrid') }}
                className={activeSection === 'hybrid' ? 'active' : ''}
              >
                Hybrid Model
              </a>
            </li>
             <li>
              <a 
                href="#hybrid" 
                onClick={(e) => { e.preventDefault(); scrollToSection('hybrid') }}
                className={activeSection === 'hybrid' ? 'active' : ''}
              >
                Lime Interpretability
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <main className="main-content">
        <section id="home" className="section">
          <Home />
        </section>
        
        <section id="bilstm" className="section">
          <BiLSTM />
        </section>
        
        <section id="distilbert" className="section">
          <DistilBERT />
        </section>
        
        <section id="hybrid" className="section">
          <HybridModel />
        </section>
      </main>
    </div>
  )
}

export default App
