import { useState } from 'react'

function HybridModel() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const analyzeSentiment = async () => {
    if (!text.trim()) {
      alert('Please enter some text to analyze')
      return
    }

    setIsLoading(true)
    
    // Simulate API call - Replace with your actual API endpoint
    setTimeout(() => {
      const mockResult = {
        sentiment: ['Positive', 'Negative', 'Neutral'][Math.floor(Math.random() * 3)],
        confidence: (Math.random() * 0.3 + 0.7).toFixed(2),
        bilstmScore: (Math.random() * 0.3 + 0.6).toFixed(2),
        distilbertScore: (Math.random() * 0.3 + 0.6).toFixed(2)
      }
      setResult(mockResult)
      setIsLoading(false)
    }, 1500)
  }

  const getSentimentColor = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case 'positive': return '#10b981'
      case 'negative': return '#ef4444'
      case 'neutral': return '#6b7280'
      default: return '#667eea'
    }
  }

  return (
    <div className="model-container" data-aos="fade-left" data-aos-duration="2000">
      <h1 className="model-title">Hybrid Model Sentiment Analysis</h1>
      <p className="model-description">
        Our hybrid approach combines the strengths of BiLSTM and DistilBERT models 
        to provide more robust and accurate sentiment predictions.
      </p>

      <div className="analysis-box">
        <div className="input-section">
          <label htmlFor="hybrid-input">Enter text to analyze:</label>
          <textarea
            id="hybrid-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text here..."
            rows="6"
            className="text-input"
          />
        </div>

        <button 
          onClick={analyzeSentiment} 
          className="check-button"
          disabled={isLoading}
        >
          {isLoading ? 'Analyzing...' : 'Check Sentiment'}
        </button>

        {result && (
          <div className="result-section">
            <h3>Analysis Result</h3>
            <div className="result-card">
              <div className="result-item">
                <span className="result-label">Sentiment:</span>
                <span 
                  className="result-value sentiment-badge"
                  style={{ backgroundColor: getSentimentColor(result.sentiment) }}
                >
                  {result.sentiment}
                </span>
              </div>
              <div className="result-item">
                <span className="result-label">Overall Confidence:</span>
                <span className="result-value">
                  {(result.confidence * 100).toFixed(1)}%
                </span>
              </div>
              <div className="confidence-bar">
                <div 
                  className="confidence-fill"
                  style={{ 
                    width: `${result.confidence * 100}%`,
                    backgroundColor: getSentimentColor(result.sentiment)
                  }}
                />
              </div>
              
              <div className="hybrid-details">
                <h4>Model Breakdown</h4>
                <div className="model-scores">
                  <div className="score-item">
                    <span className="score-label">BiLSTM Score:</span>
                    <span className="score-value">{(result.bilstmScore * 100).toFixed(1)}%</span>
                  </div>
                  <div className="score-item">
                    <span className="score-label">DistilBERT Score:</span>
                    <span className="score-value">{(result.distilbertScore * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default HybridModel
