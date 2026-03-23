import { useState } from 'react'
import './App.css'

interface ProductData {
  id: string
  name: string
  carbonFootprint: number
  pesticideUse: string
  fairTrade: boolean
  supplyChain: SupplyChainStep[]
}

interface SupplyChainStep {
  stage: string
  location: string
  date: string
  verified: boolean
}

function App() {
  const [scannedProduct, setScannedProduct] = useState<ProductData | null>(null)
  const [scanning, setScanning] = useState(false)

  // Mock product database
  const productDatabase: Record<string, ProductData> = {
    'NFC-001': {
      id: 'NFC-001',
      name: 'Organic Coffee Beans',
      carbonFootprint: 1.2,
      pesticideUse: 'None - Certified Organic',
      fairTrade: true,
      supplyChain: [
        { stage: 'Harvest', location: 'Colombia, Farm Co-op', date: '2026-02-15', verified: true },
        { stage: 'Processing', location: 'Bogotá Processing Plant', date: '2026-02-18', verified: true },
        { stage: 'Export', location: 'Port of Cartagena', date: '2026-02-22', verified: true },
        { stage: 'Distribution', location: 'US Import Hub', date: '2026-03-01', verified: true },
      ]
    },
    'NFC-002': {
      id: 'NFC-002',
      name: 'Cotton T-Shirt',
      carbonFootprint: 5.8,
      pesticideUse: 'Low - Integrated Pest Management',
      fairTrade: true,
      supplyChain: [
        { stage: 'Cotton Harvest', location: 'India, Tamil Nadu', date: '2025-11-10', verified: true },
        { stage: 'Spinning & Weaving', location: 'Mumbai Textile Mill', date: '2025-12-05', verified: true },
        { stage: 'Garment Manufacturing', location: 'Bangladesh Fair-Trade Factory', date: '2026-01-15', verified: true },
        { stage: 'Quality Check', location: 'Dhaka Inspection Center', date: '2026-01-20', verified: true },
      ]
    },
    'NFC-003': {
      id: 'NFC-003',
      name: 'Chocolate Bar',
      carbonFootprint: 2.9,
      pesticideUse: 'Moderate - Convention Farming',
      fairTrade: false,
      supplyChain: [
        { stage: 'Cocoa Harvest', location: 'Ghana', date: '2026-01-05', verified: true },
        { stage: 'Processing', location: 'Accra Processing Plant', date: '2026-01-12', verified: false },
        { stage: 'Manufacturing', location: 'Switzerland', date: '2026-02-20', verified: true },
      ]
    }
  }

  const simulateScan = () => {
    setScanning(true)
    setTimeout(() => {
      const productIds = Object.keys(productDatabase)
      const randomId = productIds[Math.floor(Math.random() * productIds.length)]
      setScannedProduct(productDatabase[randomId])
      setScanning(false)
    }, 1500)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🌱 Bio-Trace</h1>
        <p className="tagline">Verified Supply Chain Transparency</p>
      </header>

      <main className="main-content">
        {!scannedProduct ? (
          <div className="scan-section">
            <div className="nfc-icon">📱</div>
            <h2>Scan Product NFC Tag</h2>
            <p>Hold your phone near the product's NFC tag to view verified supply chain data</p>
            <button 
              className="scan-button" 
              onClick={simulateScan}
              disabled={scanning}
            >
              {scanning ? '⏳ Scanning...' : '🔍 Simulate NFC Scan'}
            </button>
          </div>
        ) : (
          <div className="product-details">
            <button className="back-button" onClick={() => setScannedProduct(null)}>
              ← Scan Another Product
            </button>

            <div className="product-header">
              <h2>{scannedProduct.name}</h2>
              <span className="product-id">ID: {scannedProduct.id}</span>
            </div>

            <div className="metrics-grid">
              <div className="metric-card carbon">
                <div className="metric-icon">🌍</div>
                <div className="metric-value">{scannedProduct.carbonFootprint} kg</div>
                <div className="metric-label">CO₂ Footprint</div>
              </div>

              <div className="metric-card pesticide">
                <div className="metric-icon">🌾</div>
                <div className="metric-value">{scannedProduct.pesticideUse}</div>
                <div className="metric-label">Pesticide Use</div>
              </div>

              <div className={`metric-card fairtrade ${scannedProduct.fairTrade ? 'certified' : 'not-certified'}`}>
                <div className="metric-icon">{scannedProduct.fairTrade ? '✅' : '❌'}</div>
                <div className="metric-value">{scannedProduct.fairTrade ? 'Certified' : 'Not Certified'}</div>
                <div className="metric-label">Fair Trade</div>
              </div>
            </div>

            <div className="supply-chain-section">
              <h3>📦 Verified Supply Chain</h3>
              <div className="supply-chain-timeline">
                {scannedProduct.supplyChain.map((step, index) => (
                  <div key={index} className="timeline-step">
                    <div className={`step-indicator ${step.verified ? 'verified' : 'unverified'}`}>
                      {step.verified ? '✓' : '?'}
                    </div>
                    <div className="step-content">
                      <div className="step-stage">{step.stage}</div>
                      <div className="step-location">📍 {step.location}</div>
                      <div className="step-date">📅 {step.date}</div>
                      <div className="step-status">
                        {step.verified ? 'Blockchain Verified' : 'Pending Verification'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="blockchain-badge">
              <span className="badge-icon">🔗</span>
              <span className="badge-text">Secured on Blockchain Ledger</span>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Fighting greenwashing with verified transparency</p>
      </footer>
    </div>
  )
}

export default App
