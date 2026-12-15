---
slug: /
title: Making addons
sidebar_label: Start here
---

<img className="logo" src={require('@site/static/img/logo.png').default} alt="Gallifreyan Chronicles" />

These pages explain how to make addons for Gallifreyan Chronicles, the Doctor Who mod for Minecraft 26.4.

An addon adds things to the mod: new TARDIS personalities, interiors, console paint jobs, skies, Daleks and more. Most
addons are just a folder of small text files. You don't need to know how to program.

## If you're new

Go through these in order:

1. [The basics](basics.md): what an addon is, where it goes, and how to write JSON. About ten minutes.
2. [Your first addon](first-personality.md): make a TARDIS personality from an empty folder, step by step.
3. [Things you can add](content/index.md): pick what to make next.

If something doesn't work, [When it won't load](troubleshooting.md) explains the error messages.

## If you've made packs before

An addon is a data pack and resource pack in one, with an [`addon.json`](addon-json.md). It goes in `gc_addons/`
instead of a world's `datapacks/`, and it's on in every world. [Making a data addon](data-addons.md) has the details,
then go to [Things you can add](content/index.md).

## If you write mods

Java addons are normal mods with an entry point the mod calls. See [Java addons](java/getting-started.md) under
Advanced.
