import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem, selectCartItems } from './CartSlice'
import { formatPrice } from './formatPrice'

const imageBase = import.meta.env.BASE_URL + 'plants/'
// Plant costs are stored in USD cents.
// eslint-disable-next-line react-refresh/only-export-components -- The cart quick-add form shares this catalog.
export const plantsArray = [
  {
    id: 'foliage',
    category: 'Foliage favorites',
    description: 'Leafy varieties with distinctive shapes, textures, and patterns.',
    plants: [
      {
        name: 'Snake Plant',
        image: imageBase + 'snake-plant.jpg',
        description: 'Upright, striped leaves make this a good fit for narrow spaces.',
        cost: 1500,
      },
      {
        name: 'Spider Plant',
        image: imageBase + 'spider-plant.jpg',
        description: 'Arching striped leaves spill over the edge of a hanging pot.',
        cost: 1200,
      },
      {
        name: 'Peace Lily',
        image: imageBase + 'peace-lily.jpg',
        description: 'Glossy leaves frame its distinctive white blooms.',
        cost: 1800,
      },
      {
        name: 'Boston Fern',
        image: imageBase + 'boston-fern.jpg',
        description: 'Soft, feathery fronds suit a bright spot with extra humidity.',
        cost: 2000,
      },
      {
        name: 'Rubber Plant',
        image: imageBase + 'rubber-plant.jpg',
        description: 'Broad, glossy leaves give this upright plant a sculptural shape.',
        cost: 1700,
      },
      {
        name: 'Golden Pothos',
        image: imageBase + 'golden-pothos.jpg',
        description: 'Trailing vines are ideal for a shelf or hanging planter.',
        cost: 1600,
      },
    ],
  },
  {
    id: 'fragrant',
    category: 'Fragrant plants',
    description: 'Scented flowers and foliage for a bright windowsill.',
    plants: [
      {
        name: 'Lavender',
        image: imageBase + 'lavender.jpg',
        description: 'Fragrant purple flower spikes favor a sunny, well-ventilated spot.',
        cost: 2000,
      },
      {
        name: 'Jasmine',
        image: imageBase + 'jasmine.jpg',
        description: 'A climbing plant with sweetly scented blooms.',
        cost: 1800,
      },
      {
        name: 'Rosemary',
        image: imageBase + 'rosemary.jpg',
        description: 'This aromatic herb has narrow leaves and a woody shape.',
        cost: 1500,
      },
      {
        name: 'Mint',
        image: imageBase + 'mint.jpg',
        description: 'Brush the textured green leaves to release their fresh scent.',
        cost: 1200,
      },
      {
        name: 'Lemon Balm',
        image: imageBase + 'lemon-balm.jpg',
        description: 'Crushed leaves release a mild lemon fragrance.',
        cost: 1400,
      },
      {
        name: 'Hyacinth',
        image: imageBase + 'hyacinth.jpg',
        description: 'A seasonal bulb with dense clusters of scented flowers.',
        cost: 2200,
      },
    ],
  },
  {
    id: 'easy',
    category: 'Easy-care plants',
    description: 'Dependable indoor varieties for a simple care routine.',
    plants: [
      {
        name: 'Aloe Vera',
        image: imageBase + 'aloe-vera.jpg',
        description: 'Fleshy rosettes do well on a bright sill with modest watering.',
        cost: 1400,
      },
      {
        name: 'ZZ Plant',
        image: imageBase + 'zz-plant.jpg',
        description: 'Glossy upright stems tolerate occasional missed watering.',
        cost: 2600,
      },
      {
        name: 'Cast Iron Plant',
        image: imageBase + 'cast-iron-plant.jpg',
        description: 'Dark green, strap-shaped leaves tolerate lower light.',
        cost: 2300,
      },
      {
        name: 'Echeveria',
        image: imageBase + 'echeveria.jpg',
        description: 'A rosette-forming succulent for a bright spot and infrequent watering.',
        cost: 1100,
      },
      {
        name: 'Chinese Evergreen',
        image: imageBase + 'chinese-evergreen.jpg',
        description: 'Patterned leaves add color in bright, indirect light.',
        cost: 2400,
      },
      {
        name: 'Geranium',
        image: imageBase + 'geranium.jpg',
        description: 'Bright flower clusters suit a sunny indoor window.',
        cost: 1600,
      },
    ],
  },
]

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
                    <span className="price">{formatPrice(plant.cost)}</span>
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
