import { useState, useEffect } from 'react'
import { Header } from './components/Header'
import { HomePage } from './components/HomePage'
import { Footer } from './components/Footer'
import { KatalogPage } from './components/KatalogPage'
import { ProfilePage } from './components/ProfilePage'
import { KontakPage } from './components/KontakPage'
import { ItemDetailPage } from './components/ItemDetailPage'

function App() {
  const [currentPage, setCurrentPage] = useState<string>('home')
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)

  // Scroll to top on page change or product selection
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [currentPage, selectedProduct])

  const handlePageChange = (page: string) => {
    setSelectedProduct(null)
    setCurrentPage(page)
  }

  const renderContent = () => {
    if (currentPage === 'katalog' && selectedProduct) {
      return (
        <ItemDetailPage
          productId={selectedProduct}
          onBack={() => setSelectedProduct(null)}
        />
      )
    }

    switch (currentPage) {
      case 'katalog':
        return <KatalogPage onSelectProduct={setSelectedProduct} />
      case 'profile':
        return <ProfilePage onPageChange={handlePageChange} />
      case 'kontak':
        return <KontakPage />
      case 'home':
      default:
        return <HomePage />
    }
  }

  return (
    <div className="bg-bg-page min-h-screen flex flex-col justify-between">
      <div>
        <Header currentPage={currentPage} onPageChange={handlePageChange} />
        <main>{renderContent()}</main>
      </div>
      <Footer onPageChange={handlePageChange} />
    </div>
  )
}

export default App
