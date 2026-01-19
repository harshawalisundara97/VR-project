import { Link, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ListingPage from './pages/ListingPage'
import './styles.css'

function App() {
  return (
    <div className="app">
      <header className="top-bar">
        <div className="brand">
          <Link to="/">RoomWalk</Link>
          <span className="tagline">3D apartment tours</span>
        </div>
        <nav className="top-nav">
          <Link to="/">Listings</Link>
        </nav>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/listing/:id" element={<ListingPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
