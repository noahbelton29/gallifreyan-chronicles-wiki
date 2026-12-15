---
title: Console and door retextures
sidebar_label: Console and door retextures
---

| | |
|---|---|
| Folders | `data/<ns>/tardis_console_variant/`, `data/<ns>/tardis_door_variant/` |
| Java needed | no |
| Reloads with | `/reload` for the data, F3+T for the textures |

A variant reuses an existing console or door model with a different texture. You don't need to touch any models.

:::caution

Variants are stored by file name alone, without the namespace. A `rust_console.json` in two different addons, or one
with the same name as a built-in variant, would clash. Start your file names with your addon id, like
`tardis_extras_rust_console.json`.

:::

## Console variants

```json title="data/tardis_extras/tardis_console_variant/tardis_extras_rust_console.json"
{
  "parent": "gallifreyan_chronicles:brachacki_console",
  "texture": "tardis_extras:rust_console",
  "sort_order": 10
}
```

```
assets/tardis_extras/textures/block_entity/rust_console.png
```

| Field | Required | Notes |
|---|---|---|
| `parent` | yes | the console whose model and controls this uses |
| `texture` | yes | a texture id. `ns:path` means `assets/ns/textures/block_entity/path.png`. |
| `glow_textures` | no | swaps one of the parent's glow groups for another texture's. See below. |
| `sort_order` | no | where it's listed among the parent's variants, lowest first. Variants without one go last. |

The variant shows up as another choice for the parent console.

### The consoles you can retexture

| `parent` | |
|---|---|
| `gallifreyan_chronicles:brachacki_console` | used by black, first doctor's, second doctor's and TUAT variants |
| `gallifreyan_chronicles:ambassadors_of_death_console` | |
| `gallifreyan_chronicles:inferno_console` | |
| `gallifreyan_chronicles:second_doctors_console_alt` | |

The easiest way to make a texture that lines up is to start from one of the mod's own, in
`assets/gallifreyan_chronicles/textures/block_entity/brachacki_console/` inside the mod jar.

### Glowing parts

Consoles have glowing parts (lights, rotor, buttons), and each animated part has four frames. The mod's files show the
naming:

```
brachacki_console/black_console.png
brachacki_console/black_console_glowmask_lights_0.png ... _3.png
brachacki_console/black_console_glowmask_rotor_0.png ... _3.png
```

Give your texture the same set of `_glowmask_<group>_<frame>.png` files to make your own glow. To borrow another
texture's glow for one group instead, use `glow_textures`:

```json
"glow_textures": {
  "lights": "gallifreyan_chronicles:console_shared/standard"
}
```

Group names have to be ones the parent console defines. An unknown group is logged as a warning.

A variant whose `parent` isn't loaded is logged and can't be used.

## Door variants

A door variant retextures the doors of an exterior model, or the interior doors.

```json title="data/tardis_extras/tardis_door_variant/tardis_extras_rust_doors.json"
{
  "parent": "gallifreyan_chronicles:brachacki_doors",
  "texture": "tardis_extras:rust_doors",
  "open_sound": "gallifreyan_chronicles:hartnell_door",
  "close_sound": "gallifreyan_chronicles:hartnell_door"
}
```

| Field | Default | Notes |
|---|---|---|
| `parent` | required | the door model this retextures |
| `texture` | required | a texture id, the same way as for consoles |
| `default` | `false` | use this one when nothing else has been picked |
| `priority` | last | the order variants are listed in, lowest first |
| `interior` | `false` | `true` for an interior door variant |
| `exterior` | none | interior doors only: the exterior these doors belong with |
| `open_sound`, `close_sound` | none | sound ids |
| `open_all_only` | `false` | interior doors only: both doors always open together |
| `cooldown_seconds` | `3.0` | time between uses |
| `block`, `particle` | none | the door block and break particle the variant uses |

The mod's own files are the best examples. `first_doctors_doors` is an exterior door and `first_doctors_interior_doors`
an interior one.

## New models

A whole new console or exterior, rather than a retexture, means new GeckoLib models, animations and hitbox bones that
have to match what the mod's code expects. That isn't covered here yet. Retextures cover most needs.
