---
title: TARDIS personalities and traits
sidebar_label: Personalities and traits
---

| | |
|---|---|
| Folder | `data/<namespace>/tardis_personality/`, `data/<namespace>/tardis_trait/` |
| Java needed | no |
| Reloads with | `/reload` |

A **TARDIS personality** decides how a TARDIS in Gallifreyan Chronicles behaves when it's pushed around. It covers
whether it'll refuse to take off when it's stressed or doesn't trust you, how it takes being hit with the mallet, and what
it actually *does* when something happens to it.

Every TARDIS gets one personality when its mind is first rolled, picked at random. On top of that it can have a few
[traits](../files/traits.md), which nudge the numbers around and can react to things too.

You don't need to know any Java to make your own. A personality is one JSON file in a data pack. The mod checks it
when the world loads, and if you've made a mistake it tells you what's wrong in the log instead of quietly ignoring it.

## How it fits together

A personality file has four parts, and all of them are optional:

- **`how_common`**: how likely a new TARDIS is to roll this personality, compared to the others.
- **`refuses_to_fly_when`**: the stress and trust levels where it stops wanting to fly.
- **`mallet`**: how scared the mallet makes it, and how much fear it takes before it gives in.
- **`on`**: what it does when things happen.

The `on` part is a list of *events* (things that happen to the TARDIS, like being hit or landing), each with a list of
*actions* to run (throw sparks, slam the doors, refuse to fly, shock whoever did it). Actions can be wrapped in simple
logic, so you can say things like "if it trusts this person less than 20, refuse, otherwise just grumble".

## A quick taste

Here's a whole personality. It refuses to fly once it's quite stressed. When someone hits it with the mallet it hits
them back, and when it lands it throws sparks a quarter of the time.

```json title="data/example_addon/tardis_personality/example_personality.json"
{
  "how_common": 10,
  "refuses_to_fly_when": { "stress_above": 45 },
  "on": {
    "unwilling_to_fly": ["refuse"],
    "mallet_hit": [
      { "type": "hit_back", "min_damage": 2, "max_damage": 5 }
    ],
    "landing": [
      { "type": "sparks", "size": "big", "chance": 0.25 }
    ]
  }
}
```

Put it in an addon, run `/reload`, and new TARDISes have a chance of rolling it.

## Where to go next

| Page | What's on it |
|---|---|
| [Your first personality](../first-personality.md) | an empty folder to a working personality, step by step |
| [How a TARDIS thinks](../mind/overview.mdx) | stress, trust, fear and trauma, and what each one does |
| [Events](../events/index.mdx) | the eight things a TARDIS can react to |
| [Actions](../reactions/actions.md) | everything it can do |
| [Ifs, chances and random picks](../reactions/logic.md) | making reactions depend on something |
| [Conditions](../reactions/conditions.md) | what you can write inside an `if` |
| [The personality file](../files/personality-file.md) | every top-level field and its default |
| [Traits](../files/traits.md) | the smaller add-ons that stack on a personality |
| [Examples](../examples.md) | complete files you can copy |
