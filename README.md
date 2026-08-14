# Animal's Bear Trail

Server-rendered website for Animal's Bear Trail Bar & Grill in Mountain, Wisconsin.

## Stack

- SvelteKit with the Node SSR adapter
- Svelte 5 and TypeScript
- Tailwind CSS 4
- Flowbite Svelte and Flowbite Svelte Icons

## Local development

```sh
npm install
npm run dev
```

## Verification

```sh
npm run check
npm run build
```

The production build runs as a Node server from `build/index.js`.

## Production deployment

The repository includes a multi-stage Docker build and Compose service for the production SSR server.

```sh
docker compose config --quiet
docker compose up -d --build
docker compose ps
```

The service listens on container port `3000`, is available to the host at
`http://127.0.0.1:7662`, and joins the external Docker network `my-network`.
The Cloudflare Tunnel public hostname `animals.collinthedev.com` should target
the service's `animals` network alias:

```text
http://animals:3000
```

`ORIGIN` is set to `https://animals.collinthedev.com` for correct SvelteKit
origin validation and URL handling behind the tunnel.

## Content notes

- Business information and public venue photos were gathered from the official Facebook page and public Google-sourced business listings in August 2026.
- The kitchen close time is 8 PM on open days.
- The menu photograph is included as a visual reference; prices and availability may change, so the live site directs guests to call for the current menu.
