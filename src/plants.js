import plantImages from './plant-data.json'

export const plantsArray = plantImages.map((group) => ({
  ...group,
  plants: group.plants.map((plant) => ({
    ...plant,
    image: import.meta.env.BASE_URL + 'plants/' + plant.image,
  })),
}))

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export function formatPrice(cents) {
  return usd.format(cents / 100)
}
