# Sentiment Analysis Web Application

A React + Vite single-page application for sentiment analysis using BiLSTM, DistilBERT, and Hybrid models.

## Features

- 🏠 **Home Page**: Introduction with video presentation
- 🔄 **BiLSTM Model**: Sentiment analysis with input and results
- 🤖 **DistilBERT Model**: Advanced transformer-based sentiment analysis
- ⚡ **Hybrid Model**: Combined approach with detailed breakdown
- 📱 **Responsive Design**: Works on all devices
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations

## Installation

1. Navigate to the project directory:
```bash
cd sentiment-analysis
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Project Structure

```
sentiment-analysis/
├── src/
│   ├── components/
│   │   ├── Home.jsx          # Home page with video
│   │   ├── BiLSTM.jsx         # BiLSTM model component
│   │   ├── DistilBERT.jsx     # DistilBERT model component
│   │   └── HybridModel.jsx    # Hybrid model component
│   ├── App.jsx                # Main application component
│   ├── App.css                # Application styles
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Customization

### Adding Your Video

Replace the placeholder video in `Home.jsx`:

```jsx
<video controls className="video-player">
  <source src="/path-to-your-video.mp4" type="video/mp4" />
</video>
```

Place your video file in the `public` folder and update the path.

### Connecting to Backend API

Each model component has a mock API call. Replace the mock implementation with your actual API endpoint:

```javascript
const response = await fetch('YOUR_API_ENDPOINT', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text })
})
const data = await response.json()
setResult(data)
```

### Expected API Response Format

```json
{
  "sentiment": "Positive",  // or "Negative" or "Neutral"
  "confidence": 0.95,       // 0.0 to 1.0
  // For Hybrid Model, also include:
  "bilstmScore": 0.92,
  "distilbertScore": 0.98
}
```

## Navigation

The application uses smooth scrolling navigation. Click on any navigation link to scroll to the corresponding section.

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Technologies Used

- React 18
- Vite
- Modern CSS with Gradients and Animations
- Responsive Design

## License

MIT
