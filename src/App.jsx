import { useEffect, useState } from 'react'
import AboutUs from './AboutUs'
import ProductList from './ProductList'
import CartItem from './CartItem'
import ShopNav from './ShopNav'
import './App.css'

function currentPage() {
  const page = window.location.hash.slice(1)
  return page === 'plants' || page === 'cart' ? page : 'home'
}

export default function App() {
  const [page, setPage] = useState(currentPage)

  useEffect(() => {
    const syncPage = () => setPage(currentPage())
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    const title = { home: 'Home', plants: 'Shop Plants', cart: 'Shopping Cart' }[page]
    document.title = title + ' | Paradise Nursery'
  }, [page])

  return (
    <>
      {page !== 'home' && <ShopNav page={page} />}
      {page === 'home' && (
        <main>
          <section className="landing">
            <div className="landing-content">
              <p className="eyebrow">The indoor plant shop</p>
              <h1>Paradise<br />Nursery</h1>
              <p className="landing-intro">Find a plant for your sunny sill, your favorite reading corner, or anywhere in between.</p>
              <a className="button button-light" href="#plants">Get Started <span aria-hidden="true">→</span></a>
            </div>
          </section>
          <AboutUs />
        </main>
      )}
      {page === 'plants' && <ProductList />}
      {page === 'cart' && <CartItem />}
      <footer className="footer"><a href="#home">Paradise Nursery</a><span>Houseplants for everyday spaces</span></footer>
    </>
  )
}
