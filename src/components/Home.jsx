
import { FaRobot } from "react-icons/fa";
import { FaRecycle } from "react-icons/fa";
import { AiFillThunderbolt } from "react-icons/ai";

function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1 className="hero-title">Singlish Sentiment Analysis Platform</h1>
        <p className="hero-subtitle">
          Advanced sentiment analysis using BiLSTM, DistilBERT, and Hybrid Models
        </p>
      </div>

      <div className="video-container">
        <h2>Introduction to Sentiment Analysis</h2>
        <p className="video-description">
          Learn how our sentiment analysis models work and how they can help you 
          understand emotions and opinions in text data.
        </p>
      </div>

      <div className="features">
        <h2>Our Models</h2>
        <div className="feature-grid">
          <div className="feature-card" data-aos="fade-right" data-aos-duration="2000">
            <div className="feature-icon"><FaRecycle /></div>
            <h3>BiLSTM</h3>
            <p>Bidirectional Long Short-Term Memory networks for context-aware sentiment analysis</p>
          </div>
          <div className="feature-card" data-aos="fade-up" data-aos-duration="2000">
            <div className="feature-icon"><FaRobot /></div>
            <h3>DistilBERT</h3>
            <p>Distilled BERT model for efficient and accurate sentiment classification</p>
          </div>
          <div className="feature-card" data-aos="fade-left" data-aos-duration="2000">
            <div className="feature-icon"><AiFillThunderbolt /></div>
            <h3>Hybrid Model</h3>
            <p>Combined approach leveraging strengths of both BiLSTM and DistilBERT</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
