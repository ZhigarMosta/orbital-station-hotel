import Header from '../../organisms/Header/Header'
import Footer from '../../organisms/Footer/Footer'
import './MainLayout.css'

export default function MainLayout({ children }) {
  return (
    <div className="app">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
