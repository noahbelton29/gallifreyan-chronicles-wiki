---
title: Events
---

An **event** is something that happens to the TARDIS. You list the ones you care about under `on` in a
[personality](personality-file#on) or [trait](traits), and give each one a list of [actions](actions):

```json
"on": {
  "mallet_hit": [ ... ],
  "landing": [ ... ]
}
```

An event you don't list just does nothing special. An event name that doesn't exist (say you typed `mallet_hitt`) is
an error, and the message lists all the real ones.

## Who "you" is

A lot of actions and conditions talk about "you". That means whoever the event is about: the person who swung the
mallet, the person who walked in, and so on. Some events don't have anyone (a TARDIS landing isn't really anyone's
doing), and anything that needs a "you" can't be used in those. The mod checks this when it loads your pack, so you'll
get a clear error instead of an action that silently does nothing.

## Summary

| Event | Fires when | "You" is | Extra numbers |
|---|---|---|---|
| [`unwilling_to_fly`](#unwilling_to_fly) | someone tries to take off and it doesn't want to | the pilot | |
| [`mallet_seen`](#mallet_seen) | someone it's afraid of is holding the mallet nearby | the mallet holder | |
| [`mallet_hit`](#mallet_hit) | it's hit with the mallet | the hitter | |
| [`mallet_hit_while_terrified`](#mallet_hit_while_terrified) | it's hit while frozen in terror | the hitter | `progress` |
| [`scared_by_player_entering`](#scared_by_player_entering) | someone it's scared of walks in | whoever came in | `severity` |
| [`stroked_too_much`](#stroked_too_much) | it's petted until it loses its temper | whoever was petting it | `severity` |
| [`taking_off`](#taking_off) | it takes off | nobody | |
| [`landing`](#landing) | it lands | nobody | |

## unwilling_to_fly

Fires when someone pulls the take-off lever while the TARDIS is past one of its
[`refuses_to_fly_when`](personality-file#refuses_to_fly_when) limits.

This is the only event where `refuse`, `balk` and `fight` work, because it's the only one with a take-off to say no to.
If none of the actions refuse, it flies anyway. That's how you'd make a TARDIS that *complains* about flying but still
does it:

```json
"unwilling_to_fly": [
  { "type": "sparks", "size": "small" },
  { "type": "add_stress", "amount": 2 }
]
```

You can't show a `message` here, because the pilot might not be close enough to see it. Use `balk` if you want the
pilot to get a clear "it doesn't want to".

Two things make this event different from the rest:

1. **Fear comes first.** If the pilot scares it past
   [`fear_needed_to_obey`](personality-file#mallet), it gives in before any of your actions run.
2. **Traits go first.** Each trait's actions run, then the personality's, but only if no trait already refused. So a
   *Stubborn* trait can refuse on behalf of a personality that would have let it go.

Having any actions here at all is what makes a personality "one that refuses to fly". Obedient has none, and so it
always flies.

## mallet_seen

Fires when a player the TARDIS is properly afraid of (not just wary) is holding the mallet near it, either inside or
by the exterior. It's checked every so often, not every tick, and won't repeat for the same person for about five
seconds.

Seeing the mallet already adds a bit of fear and stress on its own. Use this event for the reaction you'd *see*: a
flinch, the doors locking, a nervous sound.

## mallet_hit

Fires each time someone hits the TARDIS with the mallet, unless it's frozen in terror (that's the next event instead).

If nothing in your actions [reacts](conditions#already_reacted) (hits back, lashes out, savages), the mod shows a little
line about how it took the hit. Once one of yours does react, that default line is skipped.

## mallet_hit_while_terrified

Fires instead of `mallet_hit` when the TARDIS has been beaten so badly that it's frozen in terror. Each hit pushes it
closer to snapping out of it, and `progress` tells you how close it is, from just above 0 to 1. At 1 it snaps.

How many hits that takes comes from
[`hits_to_snap_out_of_terror`](personality-file#mallet). The built-in `savage` action is made for this event and gets
softer as `progress` goes up.

## scared_by_player_entering

Fires when someone the TARDIS is scared of steps inside. It's only checked when they arrive, not the whole time they're
in there, and it won't fire again for that person for about a minute.

`severity` goes from 0 to 1 and says how bad it is. Trauma, fear and how many times they've hit it all add to it. Very
low severities don't fire at all, so you'll usually see values from about 0.17 upwards.

## stroked_too_much

Fires when someone keeps petting the console after the TARDIS has had enough, and it loses its temper. `severity` (0 to
1) is how annoyed it got.

## taking_off

Fires when the TARDIS actually takes off. Nobody is "you" here, so you can't use actions that target a player. It's
good for atmosphere: sparks, a sound, a bit of stress for a nervous flier.

## landing

Fires when the TARDIS lands. Same rules as `taking_off`.

## Events from addons

Other mods can add their own events. They work just like these. Their names usually start with the addon's namespace,
like `myaddon:sees_a_dalek`, and if you get one wrong the error lists the ones that are actually loaded.
