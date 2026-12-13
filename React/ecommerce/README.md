# Ecommerce React Learning Project

A learning project built step by step with React. It brings together reusable UI components, React state and effects, API-driven product data, loading skeletons, and page routing in a small ecommerce storefront.

## Run locally

```bash
npm install
npm run dev
```

Other useful commands:

```bash
npm run build
npm run lint
npm run preview
```

## What you'll learn

- Build reusable React components and compose them into screens.
- Manage interactive UI and side effects with React hooks.
- Fetch product and category data from the DummyJSON API and show loading skeletons.
- Style responsive interfaces with Tailwind CSS.
- Set up routes and dynamic product/category URLs with React Router.
- Build product search suggestions and connect product cards to detail pages.

## Project features

- Home page with an image carousel, category navigation, and product grid.
- Reusable product cards and loading skeletons.
- Category pages with products filtered by category.
- Product detail, cart, and wishlist routes/screens.
- Navbar search with product suggestions and a clear-search control.

## Development timeline

This timeline follows the commits that changed this ecommerce project, in chronological order.

| Date | Milestone | Commits |
|---|---|---|
| 2026-11-24 | **Project foundation:** created the React app with Vite and added its essential files and configuration. | `17ed54b` |
| 2026-11-28 | **Home page and carousel:** built the first home screen and carousel, added carousel imagery and Tailwind CSS, then added chevron icons and interactive slide navigation. | `16c4e78` `c7de5f8` `1512e72` `645a0c2` `47ce631` |
| 2026-12-01 | **Carousel behavior:** added automatic slide rotation, timer handling, and indicator controls. | `bef234a` `bbb8216` `5b6f434` |
| 2026-12-03 | **Navigation and categories:** paused carousel rotation on mouse hover, added category chips to the home page, and fetched category data. | `8019805` `22fb01c` `3ff7fdd` |
| 2026-12-05 | **Product browsing:** styled category chips, added category loading feedback and skeletons, then built the product grid and product cards with fetched data. | `7f5ad94` `612b067` `ed733eb` `da5d39d` `bdcd524` |
| 2026-12-08 | **Storefront structure:** added product loading skeletons and icons, then introduced the navbar and cart, category, and wishlist screens. | `b05df42` `ddc00f4` |
| 2026-12-08 | **Routing setup:** added React Router and registered the cart, wishlist, and category screens. | `5977886` |
| 2026-12-10 | **Connected pages:** integrated routing with the navbar and application screens, then added category slugs to product browsing. | `0977045` `2d6a5c7` |
| 2026-12-12 | **Product details and search:** added the product detail page and route, its loading and error states, image selection and cart/wishlist icons, then integrated navbar search and a clear-input control. | `887f07b` `8ebab4f` `3341ebd` `d6128a7` `049feca` |

## React concepts practiced

The project progresses from basic component composition to hooks (`useState`, `useEffect`, and `useRef`), API requests, conditional loading UI, reusable components, and route parameters. The commit history shows how each feature was layered onto the app as the learning project grew.
