import MainLayout from '../MainLayout/MainLayout'
import './CatalogLayout.css'

/**
 * Template: layout for the catalog route.
 * Shares the base Header/main/Footer structure of MainLayout; kept as a
 * separate template so catalog-specific layout tweaks have a home.
 */
export default function CatalogLayout({ children }) {
  return <MainLayout>{children}</MainLayout>
}
