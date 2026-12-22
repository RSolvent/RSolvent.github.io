+++
title = "Introducing Atlas"
slug = "atlas-intro"
date = 2026-10-30T20:00:00+08:00
draft = false
atlas = false
image = "backgrounds/atlas-space.webp"
description = "Our Journey Continues..."
+++

While backing up photos from my phone one day, I scrolled through the location tags and realized I had been to quite a few places and taken plenty of photos—yet never recorded them in any organized way. That felt like a bit of a shame.

What I wanted was a personal travel atlas that could grow slowly over time: a globe floating in the midnight Milky Way, holding the cities I’ve visited, the days I stayed, and the stories worth writing down. If I once snapped a casual photo at some street corner, I wanted a tool that—even after I’ve forgotten all about it—could remind me to take a small detour back there when I pass through the same city years later.

And so Atlas was born—named literally after a collection of maps, and also as a small nod to *No Man’s Sky*.

[Open Atlas →](/en/atlas/)

## How Atlas works

Atlas is hosted on GitHub Pages—no database, no backend API, and no heavy 3D mapping engine like WebGL, Three.js, or Mapbox. Everything from geographic projection and 3D-style lighting to provincial highlighting and route replay is calculated live in the browser with native Canvas 2D and lightweight geographic utilities.

| Module | Technology / Data | Responsibility |
| :--- | :--- | :--- |
| Build-time extraction | Hugo templates | Scans posts marked `atlas = true`, extracts coordinates, dates, and albums, and embeds them as JSON |
| Projection & spherical math | D3-geo | Orthographic projection, great-circle interpolation, angular distance, and point-in-polygon checks |
| Geographic boundaries | TopoJSON (world-atlas / GeoJSON.CN) | Compact storage of world borders and all 34 provincial divisions of China |
| Globe rendering & interaction | Native Canvas 2D + JavaScript | Layered sphere rendering, four fixed lighting gradients, drag rotation, zoom, and click hit-testing |
| Seamless navigation | PJAX + APlayer + Web Audio API | Keeps the music and radio filter state uninterrupted when moving between stories and the globe |

### 1. Turning posts into map data

To keep maintenance as light as possible, I didn’t build a separate travel database. Instead, locations, coordinates, and dates live right in the TOML front matter at the top of each travel post. Taking Guangzhou as an example, it takes only a few lines:

```toml
atlas = true
photos = ["canton.jpg", "street.jpg"]

[[locations]]
city = "Guangzhou"
country = "China"
lat = 23.1291
lng = 113.2644
arrival = "2024-09-01"
```

—Simple front matter, isn’t it?

If a post covers several cities, I just add more `[[locations]]` blocks; if no arrival date is provided, Atlas falls back to the post’s publication date. At build time, a [Hugo partial](https://github.com/RSolvent/RSolvent.github.io/blob/main/layouts/_partials/atlas-data.html) automatically collects published posts marked `atlas = true`, validates their coordinates, and bundles the locations, dates, photos, and post links as inline JSON in the Atlas page. The browser reads it immediately with zero extra API requests.

### 2. The light that turns on with every visit

Once the browser receives the JSON, it sorts all visit records chronologically into a `trips` array. Both the timeline and flight routes follow this order directly, so every departure and return visit is preserved faithfully.

When drawing city markers, I deduplicate cities with a JavaScript `Map` keyed by country, provincial code (for China), and city name. Even if I visit Guangzhou several times across different years, every visit maps to the same key, so only a single light glows on the globe; clicking that light pulls every matching date back out of `trips` and lists them underneath.

Subdividing China into its 34 provincial divisions happens here too. When rendering the world map, the country-level polygon for China is filtered out and replaced with detailed provincial boundaries. For each domestic city, `Geo.geoContains` checks which provincial polygon contains its coordinates—Guangzhou (`23.1291°N, 113.2644°E`) falls inside Guangdong, so only Guangdong lights up on the map. If a simplified coastline ever misses a coastal coordinate, adding `province = "Guangdong"` to that entry serves as a reliable fallback.

### 3. Rendering a 3D globe on a 2D canvas, purely client-side

This is the most interesting part of the [Atlas renderer](https://github.com/RSolvent/RSolvent.github.io/blob/main/static/atlas/app.js). Mathematically it maintains a 3D sphere, yet on screen it only ever draws 2D graphics. Every bit of rotation, spatial depth, and atmospheric thickness comes from four steps layered together:

#### 1. Orthographic projection: flattening a sphere onto a plane

Assuming a sphere of radius `R`, any longitude and latitude `(λ, φ)` maps to a 3D point on its surface:

```text
X = R · cos φ · sin λ
Y = R · sin φ
Z = R · cos φ · cos λ
```

Imagine looking down at Earth from very far away in space, where all lines of sight are nearly parallel. Projecting surface points straight onto the screen along that sightline gives an **orthographic projection**. It naturally carries optical depth: the closer a coastline gets to the rim, the more it foreshortens, establishing the first layer of three-dimensional form.

In code, D3-geo handles this math in just a few lines:

```js
const projection = Geo.geoOrthographic().precision(.5)
const path = Geo.geoPath(projection, ctx)

projection
  .translate([x, y])    // places the globe's center on the canvas
  .scale(r)             // sets the sphere's radius
  .rotate([-lon, -lat]) // chooses which side faces the viewer
```

#### 2. Hiding cities on the far side

Try dragging Guangzhou toward the edge of the globe—the moment it crosses the horizon, its light disappears cleanly. Behind that sits a neat geometric catch.

If a city forms a spherical angle `θ` with the center of the view, its projected distance from the center of the globe on screen is `d = R · sin θ`. The catch is:

> `sin 30° = sin 150° = 0.5`

That means a city on the front of Earth and a city on the back can project to the **exact same screen pixel**. D3’s orthographic projection clips borders and routes on the far side automatically, but standalone city markers and click detection must be filtered explicitly—otherwise you could accidentally click a city on the far side of the globe:

```js
if (Geo.geoDistance([lon, lat], point) > Math.PI / 2) continue
```

`geoDistance` computes the spherical angular distance between two points: `0` is dead center, `π/2` (`90°`) sits right on the rim, and anything past `90°` is skipped from both rendering and the clickable hit list.

#### 3. Dragging and zooming: re-project every frame

The interaction itself is very lightweight. Whenever the pointer moves, screen pixel deltas are converted into longitude and latitude offsets scaled by the current radius `r`, updating the view orientation and redrawing:

```js
lon -= (e.x - prev.x) * 60 / r
lat = Math.max(-90, Math.min(90, lat + (e.y - prev.y) * 60 / r))
draw()
```

Scroll and pinch zooming work just as directly: scale the projection radius `r` proportionally and draw another frame. No 3D scene graph or shader pipeline is needed.

#### 4. Four fixed radial gradients: sculpting 3D light in 2D

With projection alone, the result still looks like a flat circular sticker covered in coastlines. What turns it into a planet floating in the night sky is a stack of **four radial gradients**:

| Layer | Draw order & visual role |
| :--- | :--- |
| `halo` | Drawn outside the silhouette, a soft icy-blue outer glow fading into deep space |
| `ocean` | Clipped inside the sphere, a base ocean gradient shifting from deep blue to midnight black |
| `shade` | Layered over land and graticules, simulating night-side shading from an upper-left light source |
| `atmosphere` | High-contrast cool blue inner glow hugging the limb, simulating orbital atmospheric scattering |

The rim atmosphere, for example, is just a restrained set of radial gradient stops:

```js
const atmosphere = ctx.createRadialGradient(x, y, .68 * r, x, y, r)
atmosphere.addColorStop(0,   '#030c1b00')
atmosphere.addColorStop(.68, '#01061765')
atmosphere.addColorStop(.88, '#2461a44d')
atmosphere.addColorStop(.97, '#589fffb5')
atmosphere.addColorStop(1,   '#c6ebfffb')
```

The key visual illusion is simple: **while the globe spins, the light never moves**. Dragging only updates `projection.rotate()`, whereas all four gradients stay pinned to the fixed screen center `(x, y)` and radius `r`. As continents, oceans, and city lights glide smoothly under stationary light and shadow, the brain instinctively reads the 2D canvas as a solid planet rotating under a fixed light source.

### 4. Great-circle replay and an idle-free pulse

When you press **Replay**, a dashed ice-blue line outlines the entire journey while a solid gold line extends along the shortest spherical path. On every frame between consecutive stops, `Geo.geoInterpolate` computes the moving beacon’s coordinates along the great-circle arc while an easing function turns the globe smoothly toward the next destination, keeping the golden dot locked to the curve.

Once the globe settles on a city, the expanding golden radar ring around the marker isn’t redrawn on Canvas at all—it is a standalone CSS animation layered above the canvas. The moment the globe stops moving, the Canvas rests completely and the browser only needs to animate that tiny ring.

[Open Atlas and replay the route →](/en/atlas/)
