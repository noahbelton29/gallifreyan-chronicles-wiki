---
title: Conditions
---

A **condition** is the text you put in an `"if"`. It reads a bit like English:

```json
"if": "stress > 40 and not is_owner"
```

## The rules

There are two kinds of word: **numbers**, like `stress` or `trust`, and **yes/no** words, like `is_owner`.

- Numbers have to be compared with something: `<`, `<=`, `>`, `>=`, `==` or `!=`.
- Yes/no words can be used as they are, and combined with `and`, `or` and `not`.
- Brackets group things, just like in maths: `(trust < 20 or fear > 60) and not is_owner`.
- `&&`, `||` and `!` work too, if you're used to them from programming.

So `severity > 0.5` is fine, but `severity` on its own is an error, because it doesn't say *what about* the severity.
`is_owner > 1` is an error too, because a yes/no word can't be bigger than anything. The error message tells you which
rule you broke, and shows an example of the right way.

`not` binds tightest, then `and`, then `or`. `a or b and c` means `a or (b and c)`. When in doubt, use brackets.

## Words you can use

### Numbers

| Word | Range | Means | Needs |
|---|---|---|---|
| `stress` | 0 to 100 | how stressed the TARDIS is | |
| `trauma` | 0 to 100 | lasting damage from being hurt | |
| `trust` | 0 to 100 | how much it trusts "you" | someone |
| `fear` | 0 to 100 | how scared of "you" it is | someone |
| `severity` | 0 to 1 | how bad things are | `scared_by_player_entering`, `stroked_too_much` |
| `progress` | 0 to 1 | how close it is to snapping out of terror | `mallet_hit_while_terrified` |

### Yes or no

| Word | True when | Needs |
|---|---|---|
| `is_owner` | "you" own this TARDIS | someone |
| `is_cowed` | it's too scared of "you" to say no | someone |
| `is_inside` | the event happened inside the TARDIS | a player |
| `already_reacted` | an earlier action already hit back or lashed out | |
| `already_refused` | an earlier action already refused to fly | `unwilling_to_fly` |
| `has_trait(id)` | the TARDIS has that [trait](../files/traits.md), for example `has_trait(loyal)` | |
| `true`, `false` | always / never | |

"Someone" means any event that has a "you". "A player" means any event except `unwilling_to_fly`, `taking_off` and
`landing`. If you use a word in an event that can't give it a value, the pack won't load, and the error lists which
events can.

`has_trait` assumes the mod's own traits if you leave the namespace off. For a trait from your own pack, write it in
full: `has_trait(example_addon:example_short_fuse)`.

### already_reacted

This is the one people trip over, so it gets its own section. It's true once an earlier action in the *same event* has
hit back: `hit_back`, `savage` or `lash_out`. Those actions don't always fire. `lash_out` does nothing at low severity,
and `hit_back` holds back if it's cowed. So this lets you do something only when they actually did:

```json
"scared_by_player_entering": [
  { "type": "lash_out", "from_severity": 0.4 },
  { "type": "reveal", "if": "already_reacted" }
]
```

It's checked when the second action runs, so it has to come *after* the one it's asking about.

## Numbers

Numbers can have decimals and can be negative: `0.35`, `-2`, `50`. Comparisons are done the same way the game stores
the values, so `severity >= 0.35` is true when severity is exactly 0.35.

## Words from addons

Addons can add their own words, and they show up in the error message's list of valid words once the addon is
installed. Typing a word that doesn't exist is always an error, never a silent false.
