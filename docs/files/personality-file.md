---
title: The personality file
---

> For a walkthrough instead of a reference, see <a href="first-personality">Your first personality</a>.

A personality is a JSON object with up to four fields. Every field is optional, and anything you leave out uses the
default listed here. A field that isn't on this page is an error, so a typo like `"mallett"` gets caught when the pack
loads instead of being silently ignored.

```json
{
  "how_common": 10,
  "refuses_to_fly_when": { "stress_above": 45, "trust_below": 30 },
  "mallet": {
    "fear_per_hit": { "min": 6, "max": 15 },
    "fear_needed_to_obey": 65,
    "trauma_per_hit": 3,
    "hits_to_snap_out_of_terror": { "min": 3, "max": 5 }
  },
  "on": { }
}
```

Files go in `data/<namespace>/tardis_personality/`. The id is the namespace plus the file name, so
`data/example_addon/tardis_personality/example_personality.json` is `example_addon:example_personality`.

## how_common

**Default:** `10`

A whole number that decides how often a new TARDIS rolls this personality. It's a weight, not a percentage. The chance
is this number divided by the total of every loaded personality's `how_common`.

The built-in ones are:

| Personality | how_common |
|---|---|
| obedient | 28 |
| submissive | 30 |
| defensive | 32 |
| aggressive | 10 |

So with just those four loaded (100 in total), a personality with `how_common` of 10 would come up about 9% of the time
(10 out of 110). Set it to `0` if you only ever want to give it out with the command.

## refuses_to_fly_when

**Default:** never

The point where the TARDIS stops wanting to fly. It has two fields, and either one being crossed is enough:

| Field | Default | Meaning |
|---|---|---|
| `stress_above` | never | unwilling once its stress reaches this (0 to 100) |
| `trust_below` | never | unwilling with a pilot it trusts less than this (0 to 100) |

When either is crossed, the `unwilling_to_fly` [event](../events/unwilling-to-fly.mdx) fires. Remember it only actually refuses
if something in that event says `refuse`, `balk` or `fight`. Some [traits](traits.md) shift the stress line down a bit, and
strangers can push it lower still.

## mallet

**Default:** fear alone never makes it obey

How the TARDIS takes being hit with the mallet.

| Field | Default | Meaning |
|---|---|---|
| `fear_per_hit` | `15` | how much scarier you get with each hit |
| `fear_needed_to_obey` | never | once it fears you this much, it flies for you even when it's unwilling |
| `trauma_per_hit` | `3` | how much lasting damage each hit does |
| `hits_to_snap_out_of_terror` | `1` to `2` | when it's frozen in terror, how many more hits it takes to snap out of it |

`fear_per_hit` and `hits_to_snap_out_of_terror` take either a single number or a range. With a range, a random value
between `min` and `max` is used each time:

```json
"fear_per_hit": 12
"fear_per_hit": { "min": 6, "max": 15 }
```

A low `fear_needed_to_obey` makes a TARDIS that caves the moment you threaten it. The submissive one uses 25. A high one
(the aggressive personality uses 65) means you'd have to be properly cruel to it, and by then it's carrying a lot of
trauma.

## on

**Default:** no reactions

A map from [event names](../events/index.mdx) to lists of [actions](../reactions/actions.md). This is where the personality comes alive:

```json
"on": {
  "mallet_hit": [
    { "type": "hit_back", "min_damage": 2, "max_damage": 6 },
    { "type": "reveal", "if": "already_reacted" }
  ],
  "landing": ["reveal"]
}
```

Each event's actions run in order, top to bottom. If the TARDIS has [traits](traits.md) with reactions to the same event,
the personality's actions run first and then each trait's, except for `unwilling_to_fly`, which runs the other way round
(see [Events](../events/unwilling-to-fly.mdx)).

## Name and description

The name and description players see, on the discovery pop-up and the monitor, come from a language file in your
addon's `assets/`:

```json title="assets/example_addon/lang/en_us.json"
{
  "discovery.example_addon.personality.example_personality": "Grumpy",
  "discovery.example_addon.personality.example_personality.desc": "Doesn't like being rushed. Let it calm down before you fly."
}
```

Traits work the same way with `trait` instead of `personality`, for example
`discovery.example_addon.trait.example_short_fuse`.

Without these, the name is made from the file name (`Example Personality`) and there's no description.

## id

You'll see `id` listed as a valid field in error messages. Leave it out. The mod fills it in from the file name.
