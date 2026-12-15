---
title: New actions, events and conditions
sidebar_label: Extending personalities
---

> Java addons only. If you're only writing personality files, you don't need this page.

Everything a personality file can use (events, actions and condition words) is backed by a registry you can add to from your
own mod. Whatever you add gets the same load-time checks as the built-in pieces, and it shows up in the error messages'
lists of valid names. So pack makers using your addon get the same help as everyone else.

Register them in your addon's `onInitialize`, which runs before data packs load.

## Adding an action

An action is a record that implements `MindAction`, with a `MapCodec` for its settings:

```java
public record ExampleAction(float power) implements MindAction {
    public static final MapCodec<ExampleAction> CODEC =
            Codec.FLOAT.optionalFieldOf("power", 2f).xmap(ExampleAction::new, ExampleAction::power);

    @Override
    public String type() {
        return "example_addon:example_action";
    }

    @Override
    public Set<MindNeed> needs() {
        return Set.of();
    }

    @Override
    public void run(MindContext context) {
        context.here((level, pos) -> level.explode(null, pos.x, pos.y, pos.z, power, Level.ExplosionInteraction.NONE));
    }
}
```

```java
MindActions.register("example_addon:example_action", ExampleAction.CODEC);
```

`needs()` says what the action needs from the event. If it uses `context.player`, return `Set.of(MindNeed.PLAYER)`, and
the mod won't let anyone put it in an event that doesn't have a player. Leaving `needs()` out means the action works
anywhere, so only do that if it really does.

| MindNeed | Means |
|---|---|
| `PERSON` | someone it has feelings about (`context.who()`) |
| `PLAYER` | a player who is there (`context.player`) |
| `SEVERITY` | `context.severity` is set |
| `PROGRESS` | `context.progress` is set |
| `TAKEOFF` | there's a take-off to refuse (`context.refusal`) |

You can't call an action `if`, `chance`, `pick_one`, `then`, `else` or `weights`, because those are taken by
[blocks](../reactions/logic.md).

## Adding an event

```java
MindEvents.register("example_addon:example_event", MindNeed.PLAYER);
```

List everything the event gives. `PLAYER` counts as `PERSON` too, so you don't need both. Then fire it when it
happens:

```java
MindContext context = new MindContext(tardis, level, player, position);
TardisMinds.fire("example_addon:example_event", context);
```

The personality's actions run first, then each trait's.

## Adding condition words

Numbers and yes/no words are registered separately, so the type checking knows which is which:

```java
MindCondition.number("example_count", MindNeed.PLAYER, context -> countDaleks(context.player));
MindCondition.flag("near_skaro", null, context -> isNearSkaro(context.tardis));
```

The second argument is what the word needs from the event, or `null` if it works anywhere. A word that needs something
can only be used in events that give it.
