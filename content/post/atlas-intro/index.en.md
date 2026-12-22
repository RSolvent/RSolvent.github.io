+++
title = "Introducing Atlas"
slug = "atlas-intro"
date = 2026-10-30T20:00:00+08:00
draft = false
atlas = false
image = "backgrounds/atlas-space.webp"
description = "Two visits to the same city. How many lights should it get on the map?"
+++

One small question kept me busy while I was building Atlas. If I visit a city twice, how many lights should it get on the map?

I settled on one. Click it and you’ll find two dates. Say I take a quick photo of a street corner on my first visit. If I go out of my way to find that same corner years later, I’d like to remember both walks.

I wanted a personal travel journal I could keep adding to, somewhere the cities, the dates and the memories could sit together. So I gave them a globe of their own, floating in the Milky Way after dark.

## Pick a light

Drag the globe until you see a familiar coastline. Scroll or pinch to get closer. Pick a city on the timeline and the globe will turn to meet you there. Press **Replay** to follow a little point of light as it traces the route in gold, one stop at a time.

When a stop has photos, click the cover to flip through the album. Click the title to read what happened before and after the shutter clicked.

## Drawing the night side

I built the globe without a heavy mapping framework. D3’s orthographic projection tells me where to put each point, and I draw the ocean, land and routes in layers on a native 2D Canvas. A soft shadow on the far side and a thin rim of blue light give the sphere its depth. Turn the globe and the continents slip through the light while the glow stays put.

For China, I drew all 34 provincial divisions separately. A visit lights up just the region that city belongs to. Much of the map is still dark. I like the idea of watching it fill in slowly.

One last detail is the little radio in the corner. PJAX swaps out the page content while the player keeps going. I can open a story and come back to the globe without missing my favorite part of the song.

[Open Atlas and give the globe a spin →](/en/atlas/)
