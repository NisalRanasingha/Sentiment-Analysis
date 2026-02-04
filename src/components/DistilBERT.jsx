import { useState } from 'react'

function DistilBERT() {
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
        confidence: (Math.random() * 0.3 + 0.7).toFixed(2)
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
    <div className="model-container" data-aos="fade-right" data-aos-duration="2000">
      <h1 className="model-title">DistilBERT Sentiment Analysis</h1>
      <p className="model-description">
        DistilBERT is a smaller, faster, and lighter version of BERT that retains 
        97% of its language understanding while being 60% faster and 40% smaller.
      </p>

      <div className="analysis-box">
        <div className="input-section">
          <label htmlFor="distilbert-input">Enter text to analyze:</label>
          <textarea
            id="distilbert-input"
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
                <span className="result-label">Confidence:</span>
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
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DistilBERT
