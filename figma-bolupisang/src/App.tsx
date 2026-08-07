import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation, useParams, useNavigate, Navigate } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { HomePage } from './pages/HomePage'
import { Footer } from './components/layout/Footer'
import { KatalogPage } from './pages/KatalogPage'
import { ProfilePage } from './pages/ProfilePage'
import { KontakPage } from './pages/KontakPage'
import { ItemDetailPage } from './pages/ItemDetailPage'

// Scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// /katalog/:id → item detail; falls back to katalog for unknown ids
function ItemRoute() {
  const { id } = useParams()
  const navigate = useNavigate()
  if (!id) return <Navigate to="/katalog" replace />
  return (
    <ItemDetailPage
      key={id}
      productId={id}
      onBack={() => navigate('/katalog')}
    />
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="bg-bg-page min-h-screen flex flex-col justify-between">
        <div>
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/katalog" element={<KatalogPage />} />
              <Route path="/katalog/:id" element={<ItemRoute />} />
              <Route path="/profil" element={<ProfilePage />} />
              <Route path="/kontak" element={<KontakPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
