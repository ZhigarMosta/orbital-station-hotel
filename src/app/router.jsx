import { Routes, Route } from 'react-router-dom'
import HomePage from '../components/pages/HomePage/HomePage'
import CatalogPage from '../components/pages/CatalogPage/CatalogPage'

/**
 * Application routes: "/" — home, "/catalog" — catalog.
 * Each page wraps itself in its own layout template.
 */
export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/catalog" element={<CatalogPage />} />
    </Routes>
  )
}
