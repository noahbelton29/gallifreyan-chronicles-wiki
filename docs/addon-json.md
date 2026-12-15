---
title: addon.json
---

Every addon has an `addon.json` at the top level of its zip, folder or jar. The mod reads it to show the addon on the
Addons screen, and to check that the addon can run before it loads it.

```json title="addon.json"
{
  "id": "example_addon",
  "name": "Example Addon",
  "version": "1.2.0",
  "description": "Two new personalities and a black console.",
  "authors": ["you"],
  "website": "https://example.com",
  "icon": "icon.png",
  "api": 1,
  "requires": {
    "gallifreyan_chronicles": ">=0.1.0 <1.0.0"
  }
}
```

## Fields

| Field | Default | Notes |
|---|---|---|
| `id` | the file name, lower-cased | `a-z`, `0-9`, `_`, `.` and `-` only. Must be unique across all installed addons. |
| `name` | the file name | shown on the Addons screen |
| `version` | empty | shown on the Addons screen, and checked by other addons' `requires` |
| `description` | empty | shown on the Addons screen |
| `authors` | none | a list of names. A single string also works, and so does `author`. |
| `website` | none | |
| `icon` | `icon.png` | path inside the addon. Ignored if it's over 512 KB. |
| `api` | `1` | the addon API version you built against. See below. |
| `requires` | none | mods or addons this one needs, each with a version range |
| `java` | none | Java addons only: `{ "main": "com.example.ExampleAddon" }` |

A data addon doesn't strictly need an `addon.json`. A zip or folder with only a `pack.mcmeta` still loads, with its id
and name taken from the file name. Without one, though, it can't say what it needs, and the Addons screen has nothing to show
about it.

## api

The addon API version is `1`. If an addon asks for a higher number than the installed mod has, it isn't loaded. The
Addons screen then says it needs a newer addon API. Leave it at `1`.

## requires

`requires` maps a mod id or addon id to a version range:

```json
"requires": {
  "gallifreyan_chronicles": ">=0.1.0",
  "another_example_addon": "^1.2.0",
  "geckolib": "*"
}
```

The mod checks each one:

- `gallifreyan_chronicles` is checked against the mod's own version
- any other id is looked up as a loaded mod first, then as an installed addon
- an addon that's installed but switched off counts as missing

If any requirement fails, the addon isn't loaded. The Addons screen shows which requirement failed and why.

### Version ranges

| Range | Matches |
|---|---|
| `*` or empty | anything |
| `1.2.0` or `=1.2.0` | exactly 1.2.0 |
| `>=1.2.0`, `>1.2.0`, `<=2.0.0`, `<2.0.0` | what it says |
| `>=1.0.0 <2.0.0` | both at once (space or comma between them) |
| `^1.2.0` | 1.2.0 up to, not including, 2.0.0. For `^0.3.1` that's up to 0.4.0. |
| `~1.2.0` | 1.2.0 up to, not including, 1.3.0 |
| `1.2.x` or `1.2.*` | any 1.2 version |
| `[1.0,2.0)` | Maven style: `[` and `]` include the end, `(` and `)` don't |
| `1.x \|\| >=3.0.0` | either side of the `\|\|` |

## When an addon won't load

The Addons screen shows each addon's state. When an addon can't load, it says why:

| Problem | Means |
|---|---|
| Cannot be read | the `addon.json` isn't valid JSON, the id has bad characters, `api` isn't a whole number, or `requires` isn't an object |
| Needs a newer addon API | `api` is higher than this mod supports |
| Works with mod version ... | the installed mod doesn't match the `gallifreyan_chronicles` range |
| Needs ... | something in `requires` is missing or switched off |
| Needs ... found ... | something in `requires` is the wrong version |
| Failed to start | a Java addon threw an error in `onInitialize`. The game log has the full error. |

The game log also lists every addon at startup, with its id, version, kind and state.
