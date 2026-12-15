---
title: Client addons and monitor pages
sidebar_label: Client addons
---

Code that only makes sense on the client, like drawing a screen, goes in a separate class so it's never loaded on a
dedicated server.

## The client entry class

Implement `GCClientAddon` (`uk.nbforge.gallifreyan_chronicles.addon.api.client`):

```java
package com.example.exampleaddon.client;

import uk.nbforge.gallifreyan_chronicles.addon.api.client.ClientAddonContext;
import uk.nbforge.gallifreyan_chronicles.addon.api.client.GCClientAddon;

public class ExampleClientAddon implements GCClientAddon {
    @Override
    public void onInitializeClient(ClientAddonContext context) {
        context.registerMonitorPage("example_page", ExamplePage::new);
    }
}
```

Point the `gallifreyan_chronicles:client_addon` property at it, next to the `gallifreyan_chronicles:addon` one:

```json title="fabric.mod.json"
"custom": {
  "gallifreyan_chronicles:addon": "com.example.exampleaddon.ExampleAddon",
  "gallifreyan_chronicles:client_addon": "com.example.exampleaddon.client.ExampleClientAddon"
}
```

```toml title="META-INF/neoforge.mods.toml"
[modproperties.example_addon]
"gallifreyan_chronicles:addon" = "com.example.exampleaddon.ExampleAddon"
"gallifreyan_chronicles:client_addon" = "com.example.exampleaddon.client.ExampleClientAddon"
```

The client class only runs if the main addon started. If it throws, the addon is marked as failed, the same way as for
the main class.

`ClientAddonContext` has `addonId()`, `logger()` and `id(path)` like the server side, plus `registerMonitorPage`.

## Monitor pages

A monitor page is an extra entry at the bottom of the TARDIS monitor's menu. It takes up the big panel to the right of
the menu.

A page has two halves:

1. **On the server**, `AddonContext.registerMonitorData(name, provider)` builds a `CompoundTag` for a TARDIS. It runs
   every time the monitor refreshes, so keep it cheap.
2. **On the client**, `ClientAddonContext.registerMonitorPage(name, factory)` makes the page that draws it. It gets
   that tag from `context.data()`.

The `name` has to be the same in both.

```java title="server side, in onInitialize"
context.registerMonitorData("example_page", tardis -> {
    CompoundTag tag = new CompoundTag();
    tag.putBoolean("raining", tardis.server().overworld().isRaining());
    return tag;
});
```

```java title="client side"
public class ExamplePage implements AddonMonitorPage {
    private final MonitorPageContext page;

    public ExamplePage(MonitorPageContext page) {
        this.page = page;
    }

    @Override
    public void render(GuiGraphicsExtractor graphics) {
        boolean raining = page.data().getBooleanOr("raining", false);
        page.text(graphics, Component.literal("WEATHER"), page.left() + 8, page.top() + 8, page.label());
        page.text(graphics, Component.literal(raining ? "RAIN" : "CLEAR"), page.left() + 8, page.top() + 20,
                raining ? page.warning() : page.value());
    }
}
```

### Files it needs

| What | Where |
|---|---|
| background | `assets/<id>/textures/gui/monitor/<name>.png` |
| menu label | `screen.<id>.monitor.tab.<name>` in your lang file |

### AddonMonitorPage

Only `render` is required.

| Method | Called |
|---|---|
| `render(graphics)` | every frame |
| `onShown()` | when the page is opened |
| `onData()` | when a fresh tag has arrived from the server |
| `tick(seconds)` | every frame while the monitor is open, with the seconds since the last one. Runs for every page, not only the one showing. |
| `mouseClicked(x, y, button)` | on a click. Return `true` if you used it. |
| `mouseScrolled(x, y, amount)` | on a scroll. Return `true` if you used it. |
| `close()` | when the monitor is closed |

### MonitorPageContext

| Method | Gives |
|---|---|
| `left()`, `top()`, `width()`, `height()` | the page area, in screen coordinates |
| `font()` | the font |
| `value()` | the monitor theme's colour for values, already faded in with the page switch |
| `label()` | the dimmer colour for labels |
| `warning()` | the red used for bad readings |
| `faded(colour)` | any colour, faded in with the page switch |
| `data()` | the latest tag from your `registerMonitorData`. Empty if nothing has arrived yet. |
| `powered()` | whether the TARDIS has power |
| `shownFor()` | milliseconds since the page was shown, for type-on effects |
| `text(graphics, text, x, y, colour)` | draws text in the monitor's style |
| `scrolling(graphics, text, x, y, width, colour)` | draws text that slides back and forth when it's wider than `width` |
| `deny(title, detail)` | shakes the monitor and shows a message, like the built-in pages do when something isn't allowed |

Use the theme colours rather than your own, so the page matches whatever monitor case the TARDIS has.
