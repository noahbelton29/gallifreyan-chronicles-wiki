---
title: The AddonContext API
sidebar_label: AddonContext
---

`onInitialize` gets an `AddonContext` (`uk.nbforge.gallifreyan_chronicles.addon.api.AddonContext`). Everything it
registers is namespaced with your addon id.

## About the addon

| Method | Returns |
|---|---|
| `addonId()` | your addon id |
| `logger()` | a logger tagged with your addon id |
| `modVersion()` | the installed Gallifreyan Chronicles version |
| `isModLoaded(String modId)` | whether another mod is installed |
| `id(String path)` | `<your id>:<path>`. The path may use `a-z`, `0-9`, `_`, `.`, `-` and `/`. Anything else throws. |

## Config and files

| Method | Does |
|---|---|
| `dataFolder()` | `config/gallifreyan_chronicles/addons/<your id>/`, created if it's missing |
| `loadConfig()` | reads `config.json` from the data folder. If there isn't one, or it can't be read, you get an empty object. |
| `saveConfig(JsonObject)` | writes `config.json` to the data folder, pretty-printed |

```java
JsonObject config = context.loadConfig();

if (!config.has("enabled")) {
    config.addProperty("enabled", true);
    context.saveConfig(config);
}
```

## Items, blocks and sounds

| Method | Registers |
|---|---|
| `registerItem(name, factory)` | an item. `factory` gets `Item.Properties` with the id already set. |
| `registerBlock(name, factory)` | a block and a plain `BlockItem` for it |
| `registerBlock(name, factory, itemFactory)` | a block and your own item for it |
| `registerBlockWithoutItem(name, factory)` | a block with no item |
| `registerSound(name)` | a sound event with the usual range |
| `registerSound(name, range)` | a sound event with a fixed range |

Items and block items are added to the **GC: Addons** creative tab.

```java
Item item = context.registerItem("example_item", Item::new);

Block block = context.registerBlock("example_block",
        properties -> new Block(properties.strength(1.5f).lightLevel(state -> 7)));

SoundEvent sound = context.registerSound("example_sound");
```

Registering only makes them exist. Like any mod, you still provide:

| For | File |
|---|---|
| item model definition | `assets/<id>/items/<name>.json` |
| model | `assets/<id>/models/item/<name>.json`, `assets/<id>/models/block/<name>.json` |
| blockstate | `assets/<id>/blockstates/<name>.json` |
| texture | `assets/<id>/textures/item/<name>.png`, `assets/<id>/textures/block/<name>.png` |
| name | `item.<id>.<name>` or `block.<id>.<name>` in `assets/<id>/lang/en_us.json` |
| sound | an entry for `<name>` in `assets/<id>/sounds.json` |
| loot | `data/<id>/loot_table/blocks/<name>.json` if the block should drop something |

## TARDIS events

| Method | Called |
|---|---|
| `onTakeOff(Consumer<Tardis>)` | each time a TARDIS takes off |
| `onLand(Consumer<Tardis>)` | each time a TARDIS lands |

Both run on the server thread. If a listener throws, the error is logged and the game carries on. After 5 failures the
listener is removed.

```java
context.onLand(tardis -> context.logger().info("TARDIS {} landed", tardis.id()));
```

## Doing something later

`runLater(MinecraftServer server, int delayTicks, Runnable action)` runs `action` on the server thread after
`delayTicks` ticks (20 a second). Errors are logged rather than crashing the server.

```java
context.onTakeOff(tardis -> context.runLater(tardis.server(), 100, () -> {
    context.logger().info("Five seconds into the flight");
}));
```

## Controls

`registerControl(String id, MapCodec<T> codec, T control)` adds a new console control type, where `T` implements
`uk.nbforge.gallifreyan_chronicles.tardis.control.TardisControl`.

The id has to:

- use only lower-case letters, digits and underscores
- start with your addon id plus an underscore, with any `.` or `-` in your id turned into `_`. For `example-addon`, ids
  start with `example_addon_`.
- not be taken already

Anything else throws.

`TardisControl` has defaults for everything except `codec()`. Override the parts you need:

| Method | For |
|---|---|
| `codec()` | the codec you registered it with |
| `states()`, `defaultState()`, `nextState(current, direction)` | how many positions it has and how it moves between them |
| `onRightClick(entity, player, hand)`, `onLeftClick(entity, player)` | handling clicks yourself |
| `onActivated(entity, player)` | after a successful right click. The default moves to the next state. |
| `onStateChanged(console, state)` | after its state changes |
| `describeState(state)` | the text shown for a state |
| `playClickSound(entity)` | the click sound |

```java
public final class ExampleControl implements TardisControl {
    public static final ExampleControl INSTANCE = new ExampleControl();
    public static final MapCodec<ExampleControl> CODEC = MapCodec.unit(INSTANCE);

    @Override
    public MapCodec<? extends TardisControl> codec() {
        return CODEC;
    }

    @Override
    public int states() {
        return 2;
    }

    @Override
    public void onStateChanged(TardisConsoleBlockEntity console, int state) {
    }
}
```

```java
context.registerControl("example_addon_control", ExampleControl.CODEC, ExampleControl.INSTANCE);
```

The built-in controls in `uk.nbforge.gallifreyan_chronicles.tardis.control` are the best reference for writing your own.

## Monitor data

`registerMonitorData(String name, Function<Tardis, CompoundTag> provider)` sends data to a monitor page your addon adds
on the client. See [Client addons](client.md#monitor-pages).

## Anything else

The API is small on purpose. For anything it doesn't cover, use the mod's classes directly (they're all in the common
jar) or a [mixin](getting-started.md#mixins). Code outside `addon.api` can change between versions, so check your
addon against each new release.
