+++
title = "Introducing Atlas"
slug = "atlas-intro"
date = 2026-10-30T20:00:00+08:00
draft = false
atlas = false
image = "backgrounds/atlas-space.webp"
description = "How Hugo, D3 and Canvas turn coordinates in a travel journal into an interactive globe."
+++

Take a sample trip from **Hangzhou to Tokyo and back to Hangzhou**. In [Atlas](/en/atlas/), that gives you three stops on the timeline and two markers on the globe. Select Hangzhou and you can switch between the two visits by date.

The timeline counts visits. The map marks cities. Both views come from the same blog posts.

## Recording a stop in a post

I keep the dates and coordinates in the TOML at the top of each Markdown file. Here’s what the first stop in Hangzhou might look like.

```toml
atlas = true
photos = ["lake.jpg", "street.jpg"]

[[locations]]
city = "Hangzhou"
country = "China"
lat = 30.2741
lng = 120.1551
arrival = "2025-05-10"
```

A post can have a `[[locations]]` block for each stop. If I leave out the arrival date, Atlas uses the publication date. When I write about an older trip, filling in the original dates puts the stops back in the right order.

At build time, a [Hugo template](https://github.com/RSolvent/RSolvent.github.io/blob/main/layouts/_partials/atlas-data.html) picks up published posts marked `atlas = true`, checks the coordinates and embeds the visits as JSON in the Atlas page. Each record carries the photo URLs and a link to the original post.

Click the cover to open the album or the title to read the story. If there are no published visits yet, Atlas loads a demo route so you can try the replay. The demo stops have no stories or albums attached.

## Three visits, two markers

The browser sorts the visits by date and keeps them in an array called `trips`. Both the timeline and the route follow that array, so the return leg to Hangzhou stays in the itinerary.

For the markers, I use a JavaScript `Map` keyed by country, provincial code where available, and city name. Both visits to Hangzhou share a key, so the globe gets one dot. Select it and Atlas looks up every visit with that key in `trips` to get the list of dates.

This is also where Atlas identifies the province. It ships with boundaries for all 34 provincial divisions of China. D3’s `geoContains` checks which polygon contains each point. Hangzhou falls inside Zhejiang, so Zhejiang is the only region highlighted in China on this trip. If a simplified coastline leaves a point just offshore, I can supply `province = "Zhejiang"` as a fallback for that stop.

## Turning a globe on a flat canvas

The [globe renderer](https://github.com/RSolvent/RSolvent.github.io/blob/main/static/atlas/app.js) uses D3’s geographic tools and the browser’s 2D Canvas API. D3’s `geoOrthographic` converts longitude and latitude into positions on the canvas using an orthographic projection. Dragging changes which coordinates face the viewer, and the renderer projects the coastlines, borders and cities again. Scrolling or pinching changes the scale.

Try dragging a city past the rim of the globe. Its marker disappears, but a city on the far side of the globe can still project to a point on the screen. Drawing it there would make it show through the planet. I use `geoDistance` to measure the angle between the city and the point facing the viewer. Beyond 90°, Atlas skips the marker and leaves it out of the list of clickable points.

A few gradients give the globe depth. After drawing the ocean, land and grid, I shade the lower right and add a thin blue glow just inside and outside the rim. As the continents turn, the lighting stays fixed on the canvas.

## How the replay follows the curve

A dashed blue line shows the whole route. A solid gold line shows how far the replay has gone. On the leg from Hangzhou to Tokyo, `geoInterpolate` finds the moving dot’s coordinates along the great-circle arc between the two cities. Each frame projects that point and uses it as the end of the gold line. The dot stays on the route even as the globe turns beneath it.

The expanding ring around the selected city is a CSS animation layered over the canvas. Once the globe stops moving, only that little ring needs to animate.

## Keeping the radio playing

Both the blog and Atlas put their page content inside `#site-page`. The radio sits outside it. [PJAX](https://github.com/RSolvent/RSolvent.github.io/blob/main/static/music/site.js) swaps the content, title and stylesheet while APlayer keeps using the same audio element. The track keeps playing as you open a travel story and return to the globe. The volume and tuning stay where you left them.

[Open Atlas and replay the route →](/en/atlas/)
