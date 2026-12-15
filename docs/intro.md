---
slug: /
title: Making addons
sidebar_label: Making addons
---

<img className="logo" src={require('@site/static/img/logo.png').default} alt="Gallifreyan Chronicles" />

These pages explain how to make addons for Gallifreyan Chronicles, for Minecraft 26.4 on NeoForge and Fabric.

## Two kinds of addon

| | Data addon | Java addon |
|---|---|---|
| What it is | a data pack, plus an `addon.json` | a normal mod jar, plus an `addon.json` |
| Goes in | `gc_addons/` | `mods/` |
| Can add | anything the mod loads from data or resource files | anything a mod can do |
| Needs Java | no | yes |
| Changes apply | on `/reload` or world load | after a restart |

Most addons can be data addons. New personalities, interiors, console retextures, Dalek types, skies and explorer
notes are all data files. You only need Java for new items, blocks, sounds, console controls, monitor pages, or new
building blocks for personalities.

## What you can add

| Content | Folder | Kind | Page |
|---|---|---|---|
| TARDIS personalities | `data/<ns>/tardis_personality/` | data | [Personalities](content/personalities.md) |
| TARDIS traits | `data/<ns>/tardis_trait/` | data | [Traits](files/traits.md) |
| Explorer notes | `data/<ns>/explorer_note/` | data | [Explorer notes](content/explorer-notes.md) |
| Interiors | `data/<ns>/tardis_interior/` and a structure | data | [Interiors](content/interiors.md) |
| Console and door retextures | `data/<ns>/tardis_console_variant/`, `data/<ns>/tardis_door_variant/` | data | [Retextures](content/console-and-door-variants.md) |
| Materialisation fades | `data/<ns>/tardis_fade/` | data | [Fades](content/fades.md) |
| Skies | `data/<ns>/dimension_sky/`, `data/<ns>/celestial_body/` | data | [Skies](content/skies.md) |
| Dalek types | `data/<ns>/dalek_type/` and models | data | [Daleks](content/daleks.md) |
| Items, blocks, sounds | code | Java | [The Java API](java/api.md) |
| Console controls | code | Java | [The Java API](java/api.md#controls) |
| Monitor pages | code | Java | [Client addons](java/client.md) |
| Personality actions, events, conditions | code | Java | [Extending personalities](java/mind.md) |
| Anything else | mixins | Java | [Getting started](java/getting-started.md#mixins) |

`<ns>` is your addon's namespace. Use your addon id, not `gallifreyan_chronicles`, unless you're replacing one of the
mod's own files on purpose.

## Where to start

1. Read [addon.json](addon-json.md). Both kinds of addon need one.
2. For a data addon, read [Data addons](data-addons.md), then the page for what you're adding.
3. For a Java addon, read [Getting started](java/getting-started.md).
4. If something doesn't load, read [When it won't load](troubleshooting.md).
