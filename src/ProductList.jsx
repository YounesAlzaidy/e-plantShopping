import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem, selectCartItems } from './CartSlice'
import { plantsArray, formatPrice } from './plants'

export default function ProductList() {
  const cartItems = useSelector(selectCartItems)
  const dispatch = useDispatch()
  const [addedToCart, setAddedToCart] = useState({})

  useEffect(() => {
    setAddedToCart(Object.fromEntries(cartItems.map(({ name }) => [name, true])))
  }, [cartItems])

  function handleAddToCart(plant) {
    dispatch(addItem(plant))
    setAddedToCart((current) => ({ ...current, [plant.name]: true }))
  }

  return (
    <main className="wrap shop-main">
      <div className="page-heading">
        <p className="eyebrow">The collection</p>
        <h1>Shop plants</h1>
        <p>Explore 18 indoor plants, from patterned foliage to fragrant blooms.</p>
      </div>
      {plantsArray.map(({ id, category, description, plants }) => (
        <section className="plant-category" key={id} aria-labelledby={'category-' + id}>
          <div className="category-heading">
            <h2 id={'category-' + id}>{category}</h2>
            <p>{description}</p>
          </div>
          <div className="product-grid">
            {plants.map((plant) => (
              <article className="plant-card" key={plant.name}>
                <img src={plant.image} alt={plant.name} width="420" height="280" loading="lazy" />
                <div className="plant-card-body">
                  <h3>{plant.name}</h3>
                  <p>{plant.description}</p>
                  <div className="plant-card-actions">
                    <span className="price">{formatPrice(plant.priceCents)}</span>
                    <button className="button" type="button" disabled={Boolean(addedToCart[plant.name])}
                      onClick={() => handleAddToCart(plant)}>
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
