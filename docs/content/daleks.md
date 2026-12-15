---
title: Dalek types
sidebar_label: Daleks
---

| | |
|---|---|
| Folder | `data/<ns>/dalek_type/` |
| Java needed | no |
| Reloads with | `/reload` for the data, F3+T for the models and textures |

A Dalek type sets a Dalek's stats, its look, and where its sparks and smoke come from when it's damaged. When a Dalek
spawns, its type is picked at random, weighted by `spawn_weight`.

## A recolour

The simplest new type reuses an existing model with your own textures:

```json title="data/example_addon/dalek_type/example_dalek.json"
{
  "shared_model": "gallifreyan_chronicles:1963",
  "health": 80,
  "armor": 14,
  "spawn_weight": 1,
  "leads_squads": true,
  "damage_states": ["broken_plunger", "broken_gun", "broken_eyestalk", "battered", "wrecked", "wrecked_blind", "exploded", "base", "chair"],
  "repair_textures": 5
}
```

Copy `gun_tip`, `eyestalk_pivot`, `seat_height`, `top_height`, `sparks` and `smoke_points` from the type you're
sharing a model with, so the effects line up. The mod's files for those are in the mod jar under
`data/gallifreyan_chronicles/dalek_type/`.

## Fields

| Field | Default | Notes |
|---|---|---|
| `health` | 50 | |
| `armor` | 10 | |
| `movement_speed` | 0.2 | |
| `spawn_weight` | 10 | how often this type is picked, compared to the others |
| `leads_squads` | `false` | whether this type can lead a squad |
| `shared_model` | none | use another type's models instead of your own. Textures are still yours. |
| `damage_states` | none | the damaged looks this type has models and textures for. See below. |
| `repair_textures` | 0 | how many repair stages an exploded Dalek has textures for |
| `gun_tip` | `[3.5, 17.5, -14]` | where shots come from, in model pixels |
| `eyestalk_pivot` | `[0, 30.75, -3.86]` | where the eyestalk turns, in model pixels |
| `eyestalk_length` | 8.6 | in model pixels |
| `seat_height` | 0.92 | in blocks, where a rider sits |
| `top_height` | 1.4 | in blocks, where the blast comes from when it explodes |
| `sparks` | none | for each damage state, a list of points `{ "pos": [x, y, z], "on_head": false }` that spark |
| `smoke_points` | none | a list of points that smoke once it has exploded |

## Damage states

A Dalek's look changes as it takes damage. The states are:

`broken_plunger`, `broken_gun`, `broken_eyestalk`, `battered`, `wrecked`, `wrecked_blind`, `exploded`, `base`, `chair`

List the ones your type has art for in `damage_states`. The undamaged look is always there and isn't listed.

## Files

For a type with id `example_addon:example_dalek`:

| What | Where |
|---|---|
| model | `assets/example_addon/geckolib/models/entity/dalek/example_dalek.json` |
| model, damaged | `assets/example_addon/geckolib/models/entity/dalek/example_dalek_<state>.json` |
| texture | `assets/example_addon/textures/entity/dalek/example_dalek.png` |
| texture, damaged | `assets/example_addon/textures/entity/dalek/example_dalek_<state>.png` |
| glow | the same texture name with `_glowmask` on the end |
| repair stages | `example_dalek_exploded_repair_<n>.png`, for `n` from 1 up to `repair_textures` |

With `shared_model`, the models come from the shared type and you only need the textures. `shared_model:
"gallifreyan_chronicles:1963"` uses `assets/gallifreyan_chronicles/geckolib/models/entity/dalek/1963.json` and its
damaged versions.

The mod's own types are `1963`, `1963_raised_base`, `1964_black`, `1965_movie_black`, `1965_movie_blue` and
`1965_movie_red`.
