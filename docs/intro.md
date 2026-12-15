---
slug: /
title: TARDIS personalities
sidebar_label: Overview
---

<div className="infobox">
  <div className="infobox-title">TARDIS personality</div>
  <table>
    <tbody>
      <tr><th>File type</th><td>JSON, in a data pack</td></tr>
      <tr><th>Folder</th><td><code>data/&lt;namespace&gt;/tardis_personality/</code></td></tr>
      <tr><th>Reloads with</th><td><code>/reload</code></td></tr>
      <tr><th>Built-in ones</th><td>obedient, submissive, defensive, aggressive</td></tr>
      <tr><th>Related</th><td><a href="traits">Traits</a></td></tr>
      <tr><th>Needs Java?</th><td>No</td></tr>
    </tbody>
  </table>
</div>

A **TARDIS personality** decides how a TARDIS in Gallifreyan Chronicles behaves when it's pushed around. It covers
whether it'll refuse to take off when it's stressed or doesn't trust you, how it takes being hit with the mallet, and what
it actually *does* when something happens to it. Some TARDISes sulk and some lock their doors. The aggressive ones hit
back.

Every TARDIS gets one personality when its mind is first rolled, picked at random. On top of that it can have a few
[traits](traits), which nudge the numbers around and can react to things too.

You don't need to know any Java to make your own. A personality is one JSON file in a data pack. The mod checks it
when the world loads, and if you've made a mistake it tells you what's wrong in the log instead of quietly ignoring it.

## How it fits together

A personality file has four parts, and all of them are optional:

- **`how_common`**: how likely a new TARDIS is to roll this personality, compared to the others.
- **`refuses_to_fly_when`**: the stress and trust levels where it stops wanting to fly.
- **`mallet`**: how scared the mallet makes it, and how much fear it takes before it gives in.
- **`on`**: what it does when things happen. This is where most of the fun is.

The `on` part is a list of *events* (things that happen to the TARDIS, like being hit or landing), each with a list of
*actions* to run (throw sparks, slam the doors, refuse to fly, shock whoever did it). Actions can be wrapped in simple
logic, so you can say things like "if it trusts this person less than 20, refuse, otherwise just grumble".

## Where to start

If you've never made a data pack before, go to [Your first personality](first-personality). It goes from an empty
folder to a working TARDIS that hates being hit, and takes about ten minutes.

If you already know your way around data packs, the reference pages are probably what you want:

| Page | What's on it |
|---|---|
| [The personality file](personality-file) | every top-level field and its default |
| [Events](events) | the things a TARDIS can react to |
| [Actions](actions) | everything it can do |
| [Ifs, chances and random picks](logic) | making reactions depend on something |
| [Conditions](conditions) | what you can write inside an `if` |
| [Traits](traits) | the smaller add-ons that stack on a personality |
| [Examples](examples) | complete files you can copy |
| [When it won't load](troubleshooting) | reading the error messages |

## A quick taste

Here's a whole personality. It refuses to fly once it's quite stressed. When someone hits it with the mallet it hits
them back, and when it lands it throws sparks a quarter of the time.

```json title="data/mypack/tardis_personality/grumpy.json"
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

That's genuinely all it takes. Drop it in a data pack, run `/reload`, and new TARDISes have a chance of being grumpy.

## See also

- [Your first personality](first-personality)
- [Traits](traits)
- [Examples](examples)
