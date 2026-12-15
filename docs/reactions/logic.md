---
title: Ifs, chances and random picks
---

Most of the time an action with an [`"if"` or `"chance"`](actions.md#making-an-action-conditional) on it is all you need.
When you want more than that (do *this*, otherwise do *that*, or pick one of a few things at random), use a **block**.

A block is an object with **no `"type"`**. It's exactly one of three kinds, depending on which word it has: `if`,
`chance` or `pick_one`.

## if

Runs `then` when the [condition](conditions.md) is true, and `else` when it isn't.

```json
{
  "if": "trust < 20",
  "then": ["refuse", { "type": "add_stress", "amount": 3 }],
  "else": ["balk"]
}
```

You need at least one of `then` and `else`. Either can be left out:

```json
{ "if": "is_owner", "else": [{ "type": "shock", "damage": 2 }] }
```

## chance

Runs `then` that fraction of the time and `else` the rest. `chance` goes from `0` (never) to `1` (always).

```json
{
  "chance": 0.3,
  "then": [{ "type": "sparks", "size": "big" }],
  "else": [{ "type": "sparks", "size": "small" }]
}
```

## pick_one

Picks one option at random and runs it. Each option is a list of actions, so one option can do several things:

```json
{
  "pick_one": [
    ["balk"],
    ["refuse", { "type": "slam_doors" }],
    [{ "type": "sparks", "size": "big" }]
  ]
}
```

Every option is equally likely unless you add `weights`, one number for each option. Bigger numbers come up more often.
They don't have to add up to anything in particular:

```json
{
  "pick_one": [["balk"], ["refuse"]],
  "weights": [3, 1]
}
```

That balks three times as often as it refuses.

## Putting blocks inside blocks

`then`, `else` and the `pick_one` options can hold blocks too, so you can nest them as deep as you like:

```json
{
  "if": "stress > 70",
  "then": [
    {
      "chance": 0.5,
      "then": ["refuse"],
      "else": ["balk"]
    }
  ],
  "else": ["balk"]
}
```

A block can only be one kind, so `{"if": ..., "chance": ...}` on the same block is an error. Put the `chance` inside the
`if`'s `then`, like above.

## Tips

- **Order matters.** Actions run top to bottom, and conditions are checked at the moment each one runs. That's what
  makes `already_reacted` useful: put it *after* the action that might react.
- **Prefer short lists.** A long chain of `if`s nested inside each other is hard to read in JSON. Often it's clearer as a
  few separate actions, each with its own `"if"`.
- **A single action works where a list goes.** `"then": "refuse"` is the same as `"then": ["refuse"]`. Lists are
  easier to add to later, though, and the built-in files always use them.
