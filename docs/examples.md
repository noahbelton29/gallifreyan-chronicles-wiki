---
title: Examples
---

Complete files you can copy and change. Each one shows off something different.

## The built-in defensive personality

This is the real file the mod ships with, so it's a good one to compare yours against. It doesn't like being pushed, but
it protects itself instead of attacking.

```json title="gallifreyan_chronicles:defensive"
{
  "how_common": 32,
  "refuses_to_fly_when": { "stress_above": 50, "trust_below": 30 },
  "mallet": {
    "fear_per_hit": { "min": 10, "max": 25 },
    "fear_needed_to_obey": 45,
    "trauma_per_hit": 4,
    "hits_to_snap_out_of_terror": { "min": 3, "max": 5 }
  },
  "on": {
    "unwilling_to_fly": [
      { "type": "add_stress", "amount": 2 },
      "refuse",
      { "type": "shield", "radius": 2.5, "push": 0.6 },
      "lock_doors",
      "reveal"
    ],
    "mallet_seen": [
      "lock_doors",
      { "type": "sound", "sound": "gallifreyan_chronicles:tardis_door_lock", "volume": 0.8, "pitch": 0.8 },
      { "type": "message", "key": "mallet_seen_braces", "colour": "gold" },
      "reveal"
    ],
    "scared_by_player_entering": [
      { "type": "lash_out", "from_severity": 0.65, "min_damage": 1, "max_damage": 3, "push": 0.5, "lift": 0.25 },
      { "type": "reveal", "if": "already_reacted" }
    ],
    "stroked_too_much": [
      { "type": "shield", "radius": 2, "push": 0.5 }
    ]
  }
}
```

## Nervous flier

Flies happily, but hates taking off and landing. It never refuses, it just makes a fuss. Nothing here can hurt anyone, so
it's a nice gentle one for survival servers.

```json title="data/example_addon/tardis_personality/example_nervous.json"
{
  "how_common": 15,
  "refuses_to_fly_when": { "stress_above": 70 },
  "on": {
    "unwilling_to_fly": [
      { "type": "sound", "sound": "minecraft:block.wooden_door.close", "volume": 0.5, "pitch": 1.4 },
      { "type": "add_stress", "amount": 1 }
    ],
    "taking_off": [
      { "type": "add_stress", "amount": 1 },
      { "type": "particles", "particle": "minecraft:smoke", "count": 6, "chance": 0.5 }
    ],
    "landing": [
      {
        "pick_one": [
          [{ "type": "sparks", "size": "small" }],
          [{ "type": "sound", "sound": "minecraft:block.anvil.land", "volume": 0.3, "pitch": 1.8 }],
          []
        ],
        "weights": [2, 1, 3]
      }
    ]
  }
}
```

The empty option in `pick_one` (`[]`) is a handy trick: it means "do nothing", so half the landings are quiet.

## Grudge

Owners get away with things that strangers don't. It refuses strangers early, and hits back harder at people it already
distrusts.

```json title="data/example_addon/tardis_personality/example_grudge.json"
{
  "how_common": 8,
  "refuses_to_fly_when": { "stress_above": 55, "trust_below": 40 },
  "mallet": { "fear_needed_to_obey": 80, "trauma_per_hit": 5 },
  "on": {
    "unwilling_to_fly": [
      {
        "if": "is_owner",
        "then": ["balk"],
        "else": ["refuse", { "type": "add_trust", "amount": -2 }]
      }
    ],
    "mallet_hit": [
      {
        "if": "trust < 30",
        "then": [{ "type": "hit_back", "min_damage": 3, "max_damage": 8 }],
        "else": [{ "type": "shield" }]
      },
      { "type": "reveal", "if": "already_reacted" }
    ],
    "scared_by_player_entering": [
      { "type": "slam_doors", "if": "not is_owner" }
    ]
  }
}
```

## Drama queen

Everything is a big deal. Good for showing how `chance`, `pick_one` and messages combine.

```json title="data/example_addon/tardis_personality/example_drama.json"
{
  "how_common": 5,
  "refuses_to_fly_when": { "stress_above": 40 },
  "mallet": { "fear_needed_to_obey": 30, "fear_per_hit": { "min": 15, "max": 30 } },
  "on": {
    "unwilling_to_fly": [
      {
        "pick_one": [
          ["refuse", { "type": "slam_doors", "shake": 1.2 }],
          ["balk", { "type": "sparks", "size": "big" }]
        ]
      },
      "reveal"
    ],
    "mallet_seen": [
      { "type": "message", "key": "mallet_seen_flinch", "colour": "gray" },
      { "type": "sparks", "size": "small", "chance": 0.5 }
    ],
    "mallet_hit": [
      { "type": "slam_doors", "volume": 2, "shake": 1 },
      { "type": "sparks", "size": "blast", "chance": 0.2 }
    ],
    "stroked_too_much": [
      {
        "if": "severity > 0.6",
        "then": [{ "type": "shock", "damage": 1 }, { "type": "slam_doors" }],
        "else": [{ "type": "sparks", "size": "small" }]
      }
    ],
    "landing": [
      { "type": "sparks", "size": "big", "chance": 0.3 }
    ]
  }
}
```

## A trait that only affects strangers

Traits can react to events as well as change numbers. This one is a *Guard Dog*: friendly to its owner, short with
everyone else.

```json title="data/example_addon/tardis_trait/example_guard_dog.json"
{
  "how_common": 6,
  "revealed_when": "a_stranger_upsets_it",
  "never_with": { "traits": ["welcoming"] },
  "refuses_strangers_sooner_by": 15,
  "trust": { "strangers_start_at": 10 },
  "on": {
    "scared_by_player_entering": [
      { "type": "shield", "radius": 3, "if": "not is_owner" }
    ],
    "unwilling_to_fly": [
      { "type": "refuse", "if": "not is_owner and trust < 25" }
    ]
  }
}
```
