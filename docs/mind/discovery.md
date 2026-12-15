---
title: Discovery
description: How players find out a TARDIS's personality and traits, and how to time the reveal.
---

A new TARDIS doesn't tell anyone what it's like. Its personality, traits and disabilities all start hidden, and players
work them out by living with it. Each discovery pops a toast and earns an advancement. There's one for finding every
trait, and one for knowing everything about your own TARDIS.

## Who has to be watching

Discoveries are for the **owner**. They only happen when the owner is there to see them: inside the TARDIS, or within 24
blocks of the exterior. If something would reveal a trait while the owner is off mining, it stays hidden, and the next
time it happens with them around counts instead.

Disabilities are the exception. Dyslexia and PTSD are revealed wherever the owner is.

Each thing is only revealed once. After that, the reveals do nothing.

## How the personality comes out

| What happens | Notes |
|---|---|
| a [`reveal`](../reactions/actions.md#reveal) action runs | this is the one you control |
| it's [unwilling to fly](refusing.mdx) | even if it ends up cowed into flying anyway |
| it takes off at 50 stress or more | only for personalities that never refuse to fly |
| its trust in the owner reaches 75 | it's comfortable enough to show you |

## How traits come out

Every trait has a [`revealed_when`](../files/traits.md#revealed_when). The moment that names comes up, the trait is
revealed. Here's what actually counts as each one:

| `revealed_when` | Counts when |
|---|---|
| `it_gets_stressed` | any stress gain at all, from anything |
| `it_loses_trust` | any trust loss, in anyone |
| `it_refuses` | it's unwilling to fly |
| `a_stranger_upsets_it` | a pilot who isn't the owner pulls the lever while it's stressed (25 or more) or unwilling |
| `it_crashes` | it crashes |
| `it_lands_upset` | it lands with 5 or more stress or trauma |
| `its_controls_stick` | a control sticks for someone |
| `it_is_hit` | it's hit with the mallet |
| `it_sees_the_mallet` | it reacts to someone holding the mallet ([`mallet_seen`](../events/mallet-seen.mdx)) |
| `never` | only a `reveal` action with this trait's moment can show it |

`it_gets_stressed` comes up almost immediately, since nearly everything stresses a TARDIS a bit. Use it for traits you
don't mind players learning on day one. `it_crashes` might not come up for weeks.

You can also reveal traits early from a reaction, by passing a moment to `reveal`:

```json
{ "type": "reveal", "traits": "it_is_hit" }
```

That reveals every trait on this TARDIS whose `revealed_when` is `it_is_hit`, as if it had just been hit.

## Timing your reveals

Revealing too early takes the mystery away. Never revealing leaves players confused about why their TARDIS behaves the
way it does. A good rule: **reveal at the moment the behaviour is obvious anyway.**

- The built-in personalities reveal right after they *visibly* react: after hitting back, after lashing out, after
  slamming the doors. By then the player has seen it.
- `{ "type": "reveal", "if": "already_reacted" }` is the pattern for "reveal only if the reaction actually fired". It
  pairs well with actions that don't always do something, like `lash_out` at low severity.
- Don't reveal in `taking_off` or `landing` unless something visible happened there too. Otherwise it reveals itself
  for no reason the player can see.
