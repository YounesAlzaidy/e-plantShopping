import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem, removeItem, selectCartCount, selectCartItems, updateQuantity } from './CartSlice'
import { formatPrice } from './formatPrice'
import { plantsArray } from './ProductList'

const allPlants = plantsArray.flatMap(({ plants }) => plants)

function calculateTotalCost(item) {
  return item.cost * item.quantity
}

export default function CartItem() {
  const items = useSelector(selectCartItems)
  const count = useSelector(selectCartCount)
  const dispatch = useDispatch()
  const [checkoutMessage, setCheckoutMessage] = useState(false)
  const [selectedPlant, setSelectedPlant] = useState('')

  const total = items.reduce((sum, item) => sum + calculateTotalCost(item), 0)
  const availablePlants = allPlants.filter(({ name }) => !items.some((item) => item.name === name))
  const plantToAdd = availablePlants.find(({ name }) => name === selectedPlant)

  function handleAddPlant(event) {
    event.preventDefault()
    if (plantToAdd) {
      dispatch(addItem(plantToAdd))
      setSelectedPlant('')
    }
  }

  function changeQuantity(item, change) {
    const quantity = item.quantity + change
    if (quantity === 0) {
      dispatch(removeItem(item.name))
    } else {
      dispatch(updateQuantity({ name: item.name, quantity }))
    }
  }

  return (
    <main className="wrap shop-main">
      <div className="page-heading">
        <p className="eyebrow">Your order</p>
        <h1>Shopping cart</h1>
        <p>{count} {count === 1 ? 'plant' : 'plants'} in your cart</p>
      </div>
      <div className="cart-layout">
        <section aria-label="Cart items">
          {items.length === 0 && (
            <div className="empty-cart">
              <h2>Your cart is empty</h2>
              <p>Explore the collection to find a plant for your home.</p>
            </div>
          )}
          {items.map((item) => (
            <article className="cart-item" key={item.name}>
              <img src={item.image} alt={item.name} width="112" height="112" />
              <div className="cart-item-info">
                <h2>{item.name}</h2>
                <p>{formatPrice(item.cost)} each</p>
                <div className="quantity" aria-label={'Quantity for ' + item.name}>
                  <button type="button" aria-label={'Decrease quantity of ' + item.name} onClick={() => changeQuantity(item, -1)}>−</button>
                  <span aria-live="polite">{item.quantity}</span>
                  <button type="button" aria-label={'Increase quantity of ' + item.name} onClick={() => changeQuantity(item, 1)}>+</button>
                </div>
              </div>
              <div className="cart-item-total">
                <span>Subtotal</span>
                <strong>{formatPrice(calculateTotalCost(item))}</strong>
                <button className="delete" type="button" aria-label={'Delete ' + item.name} onClick={() => dispatch(removeItem(item.name))}>Delete</button>
              </div>
            </article>
          ))}
          {availablePlants.length > 0 && (
            <form className="quick-add" onSubmit={handleAddPlant}>
              <div>
                <label htmlFor="quick-add-plant">Add another plant</label>
                <select id="quick-add-plant" value={plantToAdd?.name ?? ''}
                  onChange={(event) => setSelectedPlant(event.target.value)}>
                  <option value="">Select a plant</option>
                  {availablePlants.map(({ name, cost }) => (
                    <option key={name} value={name}>{name} · {formatPrice(cost)}</option>
                  ))}
                </select>
              </div>
              <button className="button" type="submit" disabled={!plantToAdd}>Add to Cart</button>
            </form>
          )}
        </section>
        <aside className="cart-summary" aria-labelledby="summary-title">
          <h2 id="summary-title">Order summary</h2>
          <p className="cart-total"><span>Cart total</span><strong aria-live="polite">{formatPrice(total)}</strong></p>
          <button className="button" type="button" onClick={() => setCheckoutMessage(true)}>Checkout</button>
          <p className="checkout-status" role="status">{checkoutMessage ? 'Checkout coming soon.' : ''}</p>
          <a className="button button-outline" href="#plants">Continue Shopping</a>
        </aside>
      </div>
    </main>
  )
}
