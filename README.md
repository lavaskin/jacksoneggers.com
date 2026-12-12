# [jacksoneggers.com](https://jacksoneggers.com)

My personal portfolio: an Angular 22 app, prerendered to static HTML and hosted on Firebase Hosting.

## Development

```sh
npm install
npm start          # dev server at http://localhost:4200
npm run build      # production build into dist/browser
```

## How it's put together

- **Content** lives in `src/app/data`: `projects.data.ts` (in display order, strongest first; `featured` ones appear on the home page) and `experience.data.ts`. Ids double as URL slugs (`/projects/service-center`, `/experience#buildable`). The `legacyId` fields keep links from the old numeric URLs working; entries added since don't need one. `skills.ts` lists the skills the hero and home page lead with.
- **Prerendering**: `ng build` renders every page in `app.routes.server.ts` to its own `index.html`, so each one has real content, a title and link-preview tags before any JavaScript runs. Anything else gets `index.csr.html`, which Firebase serves as the fallback and the router then redirects.
- **Page titles and descriptions** live in each route's `data.meta` in `app.routing.ts` (a resolver for project pages), and `PageMetaStrategy` applies them, with the canonical URL, after every navigation.
- **Icons** are inline SVGs from Font Awesome's icon packages. Add new ones to `src/app/icons.ts`.
- **Pixel rain** (`components/pixel-rain`) is a canvas behind the page. Any element with `data-rain-collider` becomes something the rain splashes on.

## Deploying

Merging into `main` deploys to Firebase Hosting through GitHub Actions. Pull requests get a preview channel.
