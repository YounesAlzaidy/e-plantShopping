import { useSelector } from 'react-redux'
import { selectCartCount } from './CartSlice'

/* eslint-disable react/prop-types -- page is assigned by App's route selection. */
export default function ShopNav({ page }) {
  const count = useSelector(selectCartCount)

  return (
    <header className="shop-header">
      <div className="wrap shop-header-inner">
        <a className="wordmark" href="#home">Paradise Nursery</a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#plants" aria-current={page === 'plants' ? 'page' : undefined}>Plants</a>
          <a href="#cart" aria-current={page === 'cart' ? 'page' : undefined}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h2l3 12h12l3-9H5" />
              <circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" />
            </svg>
            Cart <span className="cart-badge" aria-live="polite" aria-label={count + ' items'}>{count}</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
