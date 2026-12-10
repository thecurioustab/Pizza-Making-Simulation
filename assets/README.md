# Your own pizza art

Put cut-out images here and list them in `art.json`. Anything not listed falls back to the built-in drawings.

- Pizza base: a top-down photo with a transparent background, e.g. `assets/pizza-base.png`
- Toppings: one transparent PNG per piece in `assets/toppings/`, named by topping id:
  salami, chicken, shrimp, salmon, paneer, mushroom, jalapeno, paprika, capsicum, pepper, onion, olive, blackolive, tomato, pineapple, corn

Example `art.json`:

    {
      "base": "assets/pizza-base.png",
      "toppings": { "salami": "assets/toppings/salami.png", "shrimp": "assets/toppings/shrimp.png" }
    }
