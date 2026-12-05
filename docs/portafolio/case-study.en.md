# Nuvoruta · Travel routes drawn on maps

Nuvoruta is a digital travel agency demo for people discovering routes and for the agents who create them. It lets visitors follow a trip stop by stop on an illustrated map, request a simulated quote, and edit or publish routes. The brand, routes and activities are sample content.

[View demo](https://demo-nuvoruta.fmejiadev.com/) · [View code](https://github.com/franciscomh58/nuvoruta-agencia-demo-pub)

![Home page with search and a hand-drawn route](capturas/nuvoruta-portada.webp)

## The challenge

A list of destinations does not explain how they connect. Travelers need to picture the whole journey, and those who design it need to edit without exposing unfinished changes.

- Show the order and length of every stop at a glance.
- Give travelers and agents different tools under one brand.
- Avoid promising bookings, prices or transfers the demo lacks.

The map had to inspire like a travel journal and still be accurate. A decorative line that missed the actual places would have confused more than it helped.

## The solution

Travelers filter routes as a list or map, open one, and explore it by stop, by day or as a gallery. They can then request a simulated quote.

![Route with the Mérida stop open next to the map](capturas/nuvoruta-recorrido.webp)

Map and list stay in sync: choosing a stop opens its card with a photo, the activity and how to get there. Longer stays are spelled out, as in “Días 2–3” (days 2–3), so no day seems to be missing.

The quote request is stored only in the browser and reaches no agency. The interface says so; it also shows no prices.

## Hand-drawn routes

The stroke looks like a line retraced by hand, yet it passes exactly through every stop. Each map carries an “illustrative route” label so nobody mistakes it for navigation directions.

- Nearby stops are spread apart on screen so each can be selected.
- Notes are placed by priority and avoid overlapping one another.
- A button zooms into the stretch where stops crowd together.
- In the explorer, pointing at a listed route highlights it on the map.

At country scale, a short route fits beneath its own marker. In that case a dotted area is drawn, so the route remains visible and selectable.

## The agent editor

Agents add stops from the search box or the map, reorder them and fill in details. They can view the result as a traveler before saving or publishing.

![Editor with reorderable stops and an editable map](capturas/nuvoruta-editor.webp)

A published route keeps its changes in a separate copy: what travelers see stays the same until the agent publishes the changes. Discarding changes and withdrawing a publication both ask for confirmation.

If data is missing before publishing, each pending item leads to the field that resolves it. Deleting a stop can be undone, and leaving with unsaved changes opens a warning.

## Implementation decisions

A static application without a server was chosen to try both complete journeys with a simple deployment. Routes, the session and quote requests are stored in the browser.

- Storage is isolated so a service can replace it later.
- If saving fails, a notice appears and on-screen work is kept.
- Each page loads separately to reduce the initial code.
- The map base needs no key; the stroke and notes are custom.

Agent access is a demo switch without a password and is presented as such. Photos are linked from Wikimedia Commons, with authorship and license shown on the credits page.

## Experience and accessibility

The map always has an equivalent list. On mobile, the quote request stays within reach and the map can zoom into the final stretch to tell stops apart.

![Mérida–Tulum stretch enlarged on mobile](capturas/nuvoruta-detalle-movil.webp "phone")

Local reviews in November 2026 checked the screens at 1280 and 390 px with no horizontal scrolling. Automated checks with axe found no violations on the home page, explorer, detail, not-found page and editor.

Focus when moving between pages, closing dialogs with Esc, and the reduced motion preference were also verified. These checks are not an accessibility certification.

## Outcome and limitations

The demo works end to end: 18 sample routes (in Mexico, 10 other countries and a multi-country tour of Europe): 17 published and one draft. Fifteen automated tests verify rules for publishing, the route stroke and map notes.

- No bookings, prices, payments or real agency behind it.
- Data is not shared across browsers or devices.
- The map and photos depend on external services.
- No user measurements or business results.

The screenshots were taken from the application running locally on December 2, 2026. The current symbol is a concept sketch from the brand guide, not a final logo.
