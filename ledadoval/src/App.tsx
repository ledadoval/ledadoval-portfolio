import Header from './components/Header'
import Hero from './components/Hero'
import Work from './components/Work'
import Background from './components/Background'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="container" id="top">
      <Header />
      <main>
        <Hero />
        <Work />
        <Background />
      </main>
      <Footer />
    </div>
  )
}
