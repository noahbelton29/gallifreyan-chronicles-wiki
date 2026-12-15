---
title: Skies
---

| | |
|---|---|
| Folders | `data/<ns>/dimension_sky/`, `data/<ns>/celestial_body/` |
| Java needed | no |
| Reloads with | `/reload` |

A **dimension sky** replaces the sky of one dimension: its colour, its stars, and what's in it. A **celestial body** is
a sun, moon or planet that skies can use.

## Celestial bodies

```json title="data/example_addon/celestial_body/example_body.json"
{
  "texture": "example_addon:textures/environment/example_body.png",
  "size": 40,
  "color": "#ffd0b0",
  "blend": "additive",
  "fades_in_rain": true
}
```

| Field | Default | Notes |
|---|---|---|
| `texture` | required | the full texture path, including `textures/` and `.png` |
| `size` | 20 | how big it looks |
| `color` | white | a hex colour like `"#ffd0b0"` that tints the texture |
| `blend` | `normal` | `additive` makes it glow, like the vanilla sun. `normal` draws it solid, like a planet. |
| `fades_in_rain` | `true` | whether rain hides it |

## Dimension skies

```json title="data/example_addon/dimension_sky/example_dimension.json"
{
  "dimension": "example_addon:example_dimension",
  "sky_color": "#1a0f2e",
  "stars": {
    "count": 3000,
    "min_size": 0.1,
    "max_size": 0.3,
    "twinkle": 0.4
  },
  "bodies": [
    { "body": "example_addon:example_body", "orbit": { "tilt": -20 } },
    { "body": "gallifreyan_chronicles:full_moon", "orbit": { "follows": "moon", "offset": 30 }, "visibility": "night" },
    { "body": "gallifreyan_chronicles:earth", "yaw": 210, "pitch": 30 }
  ]
}
```

| Field | Default | Notes |
|---|---|---|
| `dimension` | required | the dimension id. Any dimension, including vanilla and other mods' dimensions. |
| `sky_color` | the dimension's own | a hex colour like `"#000000"` |
| `stars` | none | see below. Leave it out for no stars. |
| `bodies` | none | what's in the sky |
| `dark_disc` | `false` | draws the dark disc below the horizon, like vanilla does in the overworld |
| `overlay_fog` | none | `{ "color": "#000000", "start": 0.3, "end": 1.0 }`, fog drawn over the sky |
| `shader_dimension` | none | when a shader pack is in use, which vanilla dimension's shaders to use: `overworld`, `the_nether` or `the_end` |
| `shader_sky` | `pack` | with a shader pack: `pack` lets the pack draw the sky, `overlay` draws this sky over it |

### Stars

| Field | Default |
|---|---|
| `count` | 1500 |
| `seed` | 10842 |
| `min_size`, `max_size` | 0.15, 0.25 |
| `brightness` | 1.0 |
| `color` | white |
| `twinkle` | 0, no twinkling |
| `twinkle_speed` | 1.0 |
| `fades_in_rain` | `true` |

### Bodies

Each entry in `bodies` either names a celestial body with `body`, or gives its own `texture`. Anything set on the entry
(`size`, `color`, `blend`, `fades_in_rain`) overrides the body's own value. That's how the Gallifrey sky uses one
`sun` body for two suns of different sizes.

An entry can be **fixed** or **orbiting**.

A fixed body stays in one place. Set where with `yaw` (round the horizon), `pitch` (up from it) and `roll`, in degrees.

An orbiting body has an `orbit`, and moves across the sky with the day:

| Field | Default | Notes |
|---|---|---|
| `follows` | `sun` | `sun` or `moon`: which vanilla body's path to follow |
| `offset` | 0 | how far ahead along that path, in degrees |
| `tilt` | 0 | tilts the path, in degrees |

`visibility` is `always` (default), `day` or `night`.

## The monitor

The monitor shows a planet picture for a destination's dimension. Put one at
`assets/gallifreyan_chronicles/textures/gui/monitor/planets/<namespace>/<dimension>.png`. An image with the same name
ending in `_clouds.png` is drawn on top as a cloud layer. Without a picture the default planet is shown.
