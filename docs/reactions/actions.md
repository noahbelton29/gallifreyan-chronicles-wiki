---
title: Actions
---

An **action** is one thing the TARDIS does in response to an [event](../events/index.mdx). Every action is written one of two ways.

If it has no settings, or you're happy with the defaults, just write its name:

```json
"reveal"
```

If you want to change a setting, it's an object with a `"type"`:

```json
{ "type": "add_stress", "amount": 5 }
```

Any setting you leave out uses its default. A setting the action doesn't have is an error, and the message lists the
ones it does have.

## Making an action conditional

Any action can also take an `"if"` and a `"chance"`. It only runs if the [condition](conditions.md) is true, and then only
that fraction of the time:

```json
{ "type": "shock", "damage": 2, "if": "trust < 30", "chance": 0.5 }
```

That reads as "if it trusts you less than 30, shock you half the time". For anything more involved, like "do this,
otherwise do that", see [Ifs, chances and random picks](logic.md).

## Refusing to fly

These three only work in [`unwilling_to_fly`](../events/unwilling-to-fly.mdx). Putting them anywhere else is an error.

### refuse

Throws the lever back. If the TARDIS is already angry it does it violently, sounds the alarm, and at high anger can
lash out at people near the console.

No settings.

### balk

A softer no. It pulls the lever against the pilot, and they can talk it round by trying again gently. It's the
personality you'd want for a TARDIS that's nervous, not hostile.

No settings.

### fight

Refuses and gets angrier. Anger builds up across refusals, which is what eventually turns a `refuse` into alarms and
lashing out.

| Setting | Default | Meaning |
|---|---|---|
| `stress` | `2` | how much it gets worked up by this |

## Changing how it feels

### add_stress

| Setting | Default | Meaning |
|---|---|---|
| `amount` | required | how much to add. Use a negative number to calm it down. |

Stress is shared by the whole TARDIS, so this works in every event.

### add_trust

Changes how much it trusts "you". Needs an event that has someone.

| Setting | Default | Meaning |
|---|---|---|
| `amount` | required | how much to add, negative to take away |

### add_fear

Changes how scared of "you" it is. Needs an event that has someone.

| Setting | Default | Meaning |
|---|---|---|
| `amount` | required | how much to add, negative to take away |

### reveal

Tells the crew which personality it has. Personalities start hidden and players work them out over time, so think about
*when* you reveal. Revealing as soon as it hits back works well, because by then it's pretty obvious anyway.

| Setting | Default | Meaning |
|---|---|---|
| `personality` | `true` | reveal the personality |
| `traits` | none | also reveal any traits that are set to show up at this moment, for example `"it_is_hit"` |

The `traits` values are the same as a trait's [`revealed_when`](../files/traits.md#revealed_when).

## Talking

### message

Shows a line above the hotbar to "you". Needs an event with a player.

| Setting | Default | Meaning |
|---|---|---|
| `key` | required | which message to show |
| `colour` | `gray` | a Minecraft colour name, like `red`, `gold` or `dark_purple` |

Messages don't spam. If the same person got a message from it in the last few seconds, a new one is skipped.

#### Custom messages

`key` is a translation key without the `message.gallifreyan_chronicles.` start. So `"key": "mallet_seen_flinch"` shows
whatever `message.gallifreyan_chronicles.mallet_seen_flinch` says in the player's language.

To write your own line, add it to a language file in your addon's `assets/`:

```json title="assets/example_addon/lang/en_us.json"
{
  "message.gallifreyan_chronicles.example_ignores_you": "The TARDIS pointedly ignores you"
}
```

and use `"key": "example_ignores_you"`. A data addon loads its `assets/` as well as its `data/`, so both go in the same
addon. Players need the addon installed to see the text. Without it they see the raw key.

## Effects

These happen *where the event happened*: by the console, at the door, wherever the mallet hit. For `taking_off` and
`landing` that's the TARDIS itself.

### sound

| Setting | Default | Meaning |
|---|---|---|
| `sound` | required | a sound id, like `minecraft:block.anvil.land` or `gallifreyan_chronicles:stop_demat` |
| `volume` | `1` | how loud |
| `pitch` | `1` | above 1 is higher, below 1 is lower |

### particles

| Setting | Default | Meaning |
|---|---|---|
| `particle` | required | a particle id with no extra options, like `minecraft:smoke` or `minecraft:end_rod` |
| `count` | `10` | how many |
| `spread` | `[0.5, 0.5, 0.5]` | how far they scatter on each axis |
| `speed` | `0` | how fast they move |
| `height` | `0` | how far above the spot to puff them |

Particles that need extra options (coloured dust, block particles) aren't supported. The error says so.

### sparks

| Setting | Default | Meaning |
|---|---|---|
| `size` | `small` | `small`, `big` or `blast` |
| `height` | `1` | how far above the spot |

## Doors

### lock_doors

Shuts and locks the doors.

| Setting | Default | Meaning |
|---|---|---|
| `only_outside` | `false` | only lock them if the event happened outside the TARDIS, so it won't lock people in |

### slam_doors

Slams the doors shut and shakes the room. Happens inside and outside at once.

| Setting | Default | Meaning |
|---|---|---|
| `volume` | `1.5` | how loud the slam is |
| `shake` | `0.6` | how hard the room shakes |
| `lock` | `false` | lock them as well |

## Hurting people

Use these sparingly. They're the ones players remember. The three "hit back" actions all count as the TARDIS
[having reacted](conditions.md#already_reacted), which you can check afterwards.

### shield

Throws up a shield that pushes everyone back. Doesn't hurt anyone.

| Setting | Default | Meaning |
|---|---|---|
| `radius` | `2.5` | how far it reaches |
| `push` | `0.6` | how hard it shoves |
| `lift` | `0.2` | how much it lifts them off their feet |

### shock

Zaps "you" if they're inside the TARDIS and close to where it happened. Needs an event with a player.

| Setting | Default | Meaning |
|---|---|---|
| `range` | `4` | how close they have to be |
| `damage` | `2` | half-hearts of damage |
| `push` | `0.6` | knockback |
| `lift` | `0.3` | how much it lifts them |

### hit_back

Hits "you" back after a mallet hit. It gets softer the more scared it is of them, and doesn't happen at all once they've
scared it into obeying. Needs an event with a player.

| Setting | Default | Meaning |
|---|---|---|
| `min_damage` | `2` | damage when it's very scared |
| `max_damage` | `6` | damage when it isn't scared at all |
| `push` | `0.9` | knockback |

### savage

The worst it can do. Hurts, sets them on fire and throws them across the room. It's softer the closer it is to snapping
out of terror. Only works in [`mallet_hit_while_terrified`](../events/mallet-hit-while-terrified.mdx).

| Setting | Default | Meaning |
|---|---|---|
| `min_damage` | `4` | damage right before it snaps out |
| `max_damage` | `10` | damage on the first hit |
| `burn_seconds` | `3` | how long they burn |

### lash_out

Lashes out at someone it's scared of. It does nothing below `from_severity`, and gets harder the worse it is above that.
It never kills, and always leaves at least half a heart. Needs an event with a `severity`.

| Setting | Default | Meaning |
|---|---|---|
| `from_severity` | `0.35` | how bad it has to be before it lashes out at all |
| `min_damage` | `1` | damage right at `from_severity` |
| `max_damage` | `4` | damage at full severity |
| `push` | `0.7` | knockback |
| `lift` | `0.3` | how much it lifts them |

## Actions from addons

Other mods can add actions. Write them the same way, with their full id as the type:

```json
{ "type": "example_addon:example_action", "power": 2 }
```
