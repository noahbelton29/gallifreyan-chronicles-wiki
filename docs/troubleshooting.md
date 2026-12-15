---
title: When it won't load
---

If a personality or trait has a mistake in it, the mod refuses to load that one file and writes down why. The rest of
your pack still loads. Nothing gets half-loaded with the broken bits quietly skipped. That's deliberate: a TARDIS that
silently ignores half its reactions is much harder to debug than one that tells you what's wrong.

## Finding the error

After `/reload` (or starting the world), open the game log. In the launcher that's the *Logs* or *Console* tab. You can
also find `latest.log` in the `logs` folder of your game directory. Search it for your file name. The line looks like
this:

```text
Couldn't parse data file 'example_addon:example_personality' from 'example_addon:tardis_personality/example_personality.json':
'add_stress' doesn't have "amout". Its settings are "amount", and any action can have "if" and "chance"
```

The part after the file name is the useful bit. Ignore anything after `missed input:`, that's just the game repeating
your JSON back at you.

## Common errors

### `... doesn't have "xyz", it has ...`

A field name is misspelt or in the wrong place. The message lists the right names. Check the spelling, and check it's
inside the right `{ }`: `stress_above` goes inside `refuses_to_fly_when`, not at the top of the file.

### `unknown event 'xyz', the events are ...`

The name under `on` isn't an event. Events were renamed in an older update (`hit` became `mallet_hit`, `you_enter`
became `scared_by_player_entering`), so old packs often hit this. See [Events](events/index.mdx).

### `unknown action 'xyz', the actions are ...`

The `"type"` (or the bare name) isn't an action. Usually a typo. See [Actions](reactions/actions.md).

### `refuse in landing needs a take-off it can refuse, but landing doesn't have one`

You've used an action in an event that can't give it what it needs. Here, `refuse` only makes sense when someone's
trying to take off. The message ends with a list of events that *would* work. The same goes for conditions: `severity`
in `taking_off` fails the same way.

### `condition '...': severity is a number, so ... needs it compared`

You've used a number like it was yes or no. Write `severity > 0.5`, not `severity`. See
[Conditions](reactions/conditions.md#the-rules).

### `condition '...': unknown word 'xyz', you can use ...`

A typo in a condition, or a word from an old version (`reacted` is now `already_reacted`, `owner` is now `is_owner`).
The list after "you can use" is everything that's valid.

### `'refuse' can't have "then"`

`then` and `else` belong to [blocks](reactions/logic.md), which don't have a `"type"`. If you want an action to only run sometimes,
give it an `"if"` or `"chance"` directly:

```json
{ "type": "shock", "if": "trust < 20" }
```

### `a block can only be one of if, chance or pick_one`

You've put two of those words on the same object. Nest one inside the other's `then` instead. See
[Putting blocks inside blocks](reactions/logic.md#putting-blocks-inside-blocks).

### `an action needs a "type"`

An object with settings but no `"type"` and no `if`/`chance`/`pick_one`. Add the `"type"`.

## It loads, but doesn't do anything

- **It never refuses to fly.** Check the TARDIS is actually unwilling: is stress above `stress_above`? Also check
  [`fear_needed_to_obey`](files/personality-file.md#mallet). If the pilot scares it enough, it gives in before your actions
  run. And make sure something in `unwilling_to_fly` actually says `refuse`, `balk` or `fight`.
- **The TARDIS doesn't have your personality.** Personalities are rolled once, when the TARDIS's mind is first made.
  Existing TARDISes keep what they had. Use `/gc tardis <id> data mind personality <yours>` to test, or
  `/gc tardis <id> mind reroll` to roll again.
- **A message shows up as a weird key.** The text needs to be in a resource pack, see
  [custom messages](reactions/actions.md#custom-messages).
- **A reaction only happens once in a while.** Some events have built-in cooldowns so they don't spam. For example
  `scared_by_player_entering` only fires once a minute per person.

`/gc tardis <id> mind inspect` shows the TARDIS's current stress, trust and fear, which is usually enough to work out
why it did (or didn't) do something.
