# D'ARK Beauty

A concept skincare shop for darker skin. Brand, packaging and website design by [Gita C](https://gitachezhian.com).

**[Open the live prototype](https://dark-beauty-website-prototype.gitachezhian.workers.dev)**

![Landing page with the word MELANIN behind a portrait](docs/home.webp)

## What to look at

- **Rock wall lit by the cursor.** A small WebGL shader works out the surface from a photo and lights it as the pointer moves. See `rock wall` in `app.js`.
- **Drips.** SVG shapes merge like liquid through a blur and colour filter, and move with the scroll.
- **Shop by concern.** Five tiles open the catalogue, already filtered.
- **Quiz.** Five questions, then a pair of products that suits your concern.
- **Checkout.** Eight fields, no account, and errors shown next to each label.
- **One screen per section.** On tablets and larger, each section and pop-up fits the window without scrolling inside it.

| Shop by concern | Product | Checkout |
| --- | --- | --- |
| ![Five category tiles](docs/concerns.webp) | ![Product pop-up](docs/product.webp) | ![Checkout with three columns](docs/checkout.webp) |

## Built with

Plain HTML, CSS and JavaScript, with no framework and no build step. [GSAP](https://gsap.com) handles the animation and [Lenis](https://github.com/darkroomengineering/lenis) the smooth scrolling. It is hosted on Cloudflare Workers.

## Accessibility

- Pop-ups use the native `<dialog>` element, so Escape closes them and focus returns to where you were.
- Animation is switched off for people who ask for reduced motion.
- Product tabs work with the arrow keys.

## Run it

```
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Good to know

This is a portfolio project, not a real shop. Prices, shipping, returns and reviews are samples. Nothing typed into the checkout is sent or stored, and the card number is a fixed test number.

Model: Sofia Miacova. Photographer unknown. Not affiliated with or endorsed by the model.

The brand, packaging and photos are not licensed for reuse.
