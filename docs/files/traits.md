---
title: Traits
---

A **trait** is a smaller quirk that sits on top of a personality. A defensive TARDIS might also be *Loyal* and *Skittish*,
and those change the numbers a bit and can react to events too.

Every TARDIS rolls one to three traits when its mind is made (most get two). They're picked at random, weighted by
`how_common`, and skipping any that clash with the personality or with a trait it already has.

Trait files go in `data/<namespace>/tardis_trait/`.

```json title="data/example_addon/tardis_trait/example_short_fuse.json"
{
  "how_common": 8,
  "revealed_when": "it_gets_stressed",
  "never_with": { "traits": ["forgiving"], "personalities": ["obedient"] },
  "stress": { "builds_up": 1.5 },
  "refuses_sooner_by": 10,
  "on": {
    "unwilling_to_fly": [{ "type": "slam_doors", "if": "stress > 80" }]
  }
}
```

The name and description shown when it's discovered go in a lang file, under
`discovery.<namespace>.trait.<name>` and `discovery.<namespace>.trait.<name>.desc`. See
[Name and description](personality-file.md#name-and-description).

## Multipliers

Most trait numbers are **multipliers**. `1` means no change, `1.5` means 50% more, `0.5` means half. Leave a field out
and it's `1`.

| Field | What it multiplies |
|---|---|
| `stress.builds_up` | how fast stress goes up |
| `stress.calms_down` | how fast stress goes back down |
| `fear.fades` | how fast fear wears off |
| `trust.gained` | how fast it learns to trust people |
| `trust.lost` | how fast it stops trusting people |
| `trust.lost_when_abused` | trust lost from being hit or mistreated |
| `trauma_taken` | trauma from every source |
| `crash_damage` | how much a crash hurts it |

If a TARDIS has two traits that both change the same thing, they multiply together. `1.5` and `1.2` make `1.8`.

## Other fields

| Field | Default | Meaning |
|---|---|---|
| `how_common` | `10` | weight for rolling this trait. `0` means never rolled, only given by command. |
| `revealed_when` | `never` | when players find out it has this trait, see below |
| `never_with` | nothing | `traits` and `personalities` it can never be rolled with |
| `trust.starts_at` | `50` | the trust it starts with (0 to 100). With several traits, the lowest wins. |
| `trust.strangers_start_at` | normal | the trust it starts with towards strangers. Lowest wins here too. |
| `refuses_sooner_by` | `0` | moves the stress limit for flying down by this much |
| `refuses_strangers_sooner_by` | `0` | same, but only for pilots who aren't its owner |
| `if_betrayed` | none | multipliers that kick in after its owner betrays it (beats it after it trusted them) |
| `on` | nothing | [events](../events/index.mdx) it reacts to, same as a personality |

`if_betrayed` has `trust_gained`, `trust_lost` and `trauma_taken`, all multipliers. Once the TARDIS has been betrayed,
they take over from the trait's usual `trust.gained`, `trust.lost` and `trauma_taken`. Leave `if_betrayed` out and
betrayal doesn't change anything for this trait.

Ids in `never_with` without a namespace are the mod's own (`obedient`, `loyal`). Write yours in full, like
`example_addon:example_personality`.

### revealed_when

Traits are hidden until something gives them away. `revealed_when` picks the moment:

| Value | Revealed when it... |
|---|---|
| `it_gets_stressed` | gets properly stressed |
| `it_loses_trust` | loses trust in someone |
| `it_refuses` | refuses to fly |
| `a_stranger_upsets_it` | is upset by a stranger |
| `it_crashes` | crashes |
| `it_lands_upset` | lands while upset |
| `its_controls_stick` | has its controls stick |
| `it_is_hit` | is hit with the mallet |
| `it_sees_the_mallet` | sees the mallet |
| `never` | (stays hidden) |

The [`reveal`](../reactions/actions.md#reveal) action can also reveal traits early, by passing one of these as its `traits` setting.

## Trait reactions

Traits use exactly the same `on` block as personalities. The personality's actions run first, then each trait's in turn.
The exception is `unwilling_to_fly`, where traits run first and the personality only gets a go if no trait already
refused. That's what lets a *Stubborn* trait make an otherwise easy-going TARDIS dig its heels in.

If you want a trait to do something only with certain personalities, `has_trait` won't help (that checks traits). Use
`never_with` to keep it off the personalities it doesn't suit.
