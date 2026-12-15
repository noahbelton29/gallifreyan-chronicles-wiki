---
title: Interiors
---

| | |
|---|---|
| Folders | `data/<ns>/tardis_interior/`, `data/<ns>/structure/` |
| Java needed | no |
| Reloads with | `/reload` |

An interior is a structure file (`.nbt`) plus a small JSON file that names it. Players switch to it from the
**Interior** page of the TARDIS monitor.

## The files

```
data/example_addon/tardis_interior/example_interior.json
data/example_addon/structure/example_interior.nbt
assets/gallifreyan_chronicles/textures/gui/monitor/interiors/example_addon/example_interior.png   (optional)
```

The structure has the same id as the interior: `example_addon:example_interior` loads
`data/example_addon/structure/example_interior.nbt`.

```json title="data/example_addon/tardis_interior/example_interior.json"
{
  "exterior": "gallifreyan_chronicles:first_doctors_exterior",
  "monitor_case": "brachacki"
}
```

| Field | Default | Notes |
|---|---|---|
| `exterior` | the default exterior | the exterior this interior goes with. If it isn't loaded, the default is used. |
| `monitor_case` | `default` | the frame drawn around the monitor screen. See below. |

Both fields are optional, so `{}` is a valid interior.

## Building the structure

Build it in a normal world and save it with a structure block, the usual vanilla way. Then copy the `.nbt` from the
world's `generated/<namespace>/structures/` folder into your addon's `data/<ns>/structure/`.

The structure needs:

- **a TARDIS console** block. It's found when the interior is placed, and linked to the TARDIS. If there isn't one, a
  console is put in the middle of the structure, one block up from the bottom.
- **an interior door**. Players arrive at it when they walk in through the exterior. Without one they arrive at the
  structure's corner and a warning is logged.

Everything else is up to you.

An interior whose structure name starts with `template` can't be picked on the monitor. The mod's
`template_interior` is the fallback used when nothing else is available.

## Switching to it

On the monitor's Interior page, a player picks the interior. The TARDIS then counts down while everyone gets out (20
seconds), seals itself (30 seconds), and rebuilds the inside from the new structure.

If the interior doesn't appear or can't be built, check the log for `Missing interior template`. It means the structure
file isn't where the id says it should be.

## The monitor

The Interior page shows each interior with a preview image and a name.

| What | Where | If missing |
|---|---|---|
| preview | `assets/gallifreyan_chronicles/textures/gui/monitor/interiors/<ns>/<path>.png` | no picture |
| name | `interior.gallifreyan_chronicles.<path>` in a lang file | the path made readable, without `_interior` |
| monitor case | `assets/<ns>/textures/gui/monitor/case/<case>.png` | the default case |

The preview and the name always use the `gallifreyan_chronicles` namespace, wherever your interior lives. The preview
is cropped to a square.

For `monitor_case`, a plain name like `brachacki` means the mod's own case. Use `example_addon:example_case` for one in
your addon, at `assets/example_addon/textures/gui/monitor/case/example_case.png`. The built-in cases are `default`,
`brachacki`, `hellbent` and `tuat`.
