import Header from '../../organisms/Header/Header'
import Footer from '../../organisms/Footer/Footer'
import './MainLayout.css'

/**
 * Template: base page layout — fixed Header, flexible main content, Footer.
 */
export default function MainLayout({ children }) {
  return (
    <div className="app">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
