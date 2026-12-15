---
title: Materialisation fades
sidebar_label: Fades
---

| | |
|---|---|
| Folder | `data/<ns>/tardis_fade/` |
| Java needed | no |
| Reloads with | `/reload` |

A fade controls how the exterior fades out on take-off and back in on landing. There are two types: `fade`, which goes
smoothly, and `pulse`, which throbs in and out the way it does on screen.

```json title="data/example_addon/tardis_fade/example_fade.json"
{
  "type": "pulse",
  "takeoff_delay_ticks": 40,
  "fade_out_ticks": 300,
  "fade_in_ticks": 360,
  "pulse_ticks": 60,
  "pulse_ramp": 1.5,
  "pulse_depth": 0.7
}
```

Set a TARDIS's fade with:

```
/gc tardis <id> data fade example_addon:example_fade
```

## Timing, both types

All times are in ticks (20 a second).

| Field | Default | Range | Notes |
|---|---|---|---|
| `takeoff_delay_ticks` | 50 | 0 to 24000 | how long after take-off starts before it begins to fade |
| `fade_out_ticks` | 210 | 1 to 24000 | how long fading out takes |
| `fade_in_ticks` | 265 | 1 to 24000 | how long fading in takes |

## type: fade

| Field | Default | Range | Notes |
|---|---|---|---|
| `curve` | 1.0 | 0.1 to 10 | 1 is a straight fade. Above 1 it stays solid longer, then goes quickly. Below 1 it goes faint quickly, then lingers. |

## type: pulse

| Field | Default | Range | Notes |
|---|---|---|---|
| `pulse_ticks` | 35 | 1 to 1200 | the length of one pulse |
| `pulse_depth` | 1.0 | 0 to 1 | how far each pulse dips. 1 dips to invisible, 0 doesn't pulse at all. |
| `pulse_ramp` | 2.5 | 0 to 100 | how quickly the pulses reach full depth. Lower values start gentle and build up. |

The mod's own fades are `gallifreyan_chronicles:classicwho` (`fade`, defaults), `gallifreyan_chronicles:newwho`
(`pulse`, defaults) and `gallifreyan_chronicles:slow_pulse`.
