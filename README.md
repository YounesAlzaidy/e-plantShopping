# Paradise Nursery | e-plantShopping

Paradise Nursery is a React and Redux Toolkit storefront for indoor plants. Browse 18 different plants across three categories, add plants to the cart, and adjust quantities while the cart badge and prices update. Checkout displays a coming-soon message.

[Open the live storefront](https://younesalzaidy.github.io/e-plantShopping/).

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Run `npm run lint` to check the source and `npm run build` to create the static site in `dist/`.

## Project files

| File | Purpose |
| --- | --- |
| [AboutUs.jsx](src/AboutUs.jsx) | Nursery overview |
| [App.css](src/App.css) | Landing background and responsive storefront styles |
| [App.jsx](src/App.jsx) | Landing page and navigation between views |
| [CartSlice.jsx](src/CartSlice.jsx) | Redux cart actions and selectors |
| [ProductList.jsx](src/ProductList.jsx) | Plant categories and add-to-cart controls |
| [CartItem.jsx](src/CartItem.jsx) | Cart quantities, subtotals, total, and checkout |

Cart state is held in memory for the current session and resets on a full page reload. Prices are stored as integer USD cents.

Built from the [IBM Skills Network starter repository](https://github.com/ibm-developer-skills-network/e-plantShopping). Photo sources are listed in [IMAGE-CREDITS.md](IMAGE-CREDITS.md).


## Publish updates

Run `npm run deploy` to build and push the site to the `gh-pages` branch. GitHub Pages serves this branch from its root.
