---
title: Your first addon
---

This page walks through making a small addon from scratch: one TARDIS personality. By the end you'll have a TARDIS that
sulks when it's stressed, flinches when it sees the mallet, and gives you a little shock if you hit it.

It doesn't assume you've made a data pack before, but read [The basics](basics.md) first if JSON or namespaces are new
to you.

## 1. Make the addon

On the title screen, open **Addons** and click **Open Addons Folder**. Make a new folder there for your addon. I'll call
mine `example_addon`, but it can be anything.

Inside it, make this layout:

```text
example_addon/
├── addon.json
├── pack.mcmeta
└── data/
    └── example_addon/
        └── tardis_personality/
            └── example_personality.json
```

`example_addon` is your **namespace**. It's just a short lowercase name that keeps your stuff separate from everyone else's. Use
letters, numbers and underscores. The file name (`example_personality`) becomes the personality's name, so your personality's full id
ends up as `example_addon:example_personality`.

`addon.json` names the addon:

```json title="addon.json"
{
  "id": "example_addon",
  "name": "Example Addon",
  "version": "1.0.0",
  "requires": {
    "gallifreyan_chronicles": ">=0.1.0"
  }
}
```

`pack.mcmeta` tells Minecraft this folder is a pack. For Minecraft 26.4 it looks like this:

```json title="pack.mcmeta"
{
  "pack": {
    "description": "A moodier TARDIS",
    "min_format": 104,
    "max_format": 129
  }
}
```

[addon.json](addon-json.md) and [Data addons](data-addons.md) explain both files in full.

Restart the game, or reopen the Addons screen, and check `Example Addon` is listed and switched on.

## 2. Write the personality

Open `example_personality.json` and start with this:

```json title="data/example_addon/tardis_personality/example_personality.json"
{
  "how_common": 10,
  "refuses_to_fly_when": { "stress_above": 50 },
  "mallet": { "fear_needed_to_obey": 70 },
  "on": {
    "unwilling_to_fly": ["refuse"]
  }
}
```

Going through it line by line:

- `how_common` is a weight. Most of the built-in personalities sit around 30, so 10 makes this one fairly rare. See [the personality file](files/personality-file.md#how_common) for how the weights work.
- `refuses_to_fly_when` says it stops wanting to fly once its stress reaches 50 (stress goes from 0 to 100).
- `mallet` says that if someone scares it enough (fear of 70 or more), it'll fly for them anyway. Leave this out and
  fear never makes it give in.
- `on` says what to do. When it's `unwilling_to_fly`, it runs `refuse`, which throws the lever back.

That's already a working personality. The rest of this page adds some character to it.

:::note

Being unwilling and refusing are separate things. Once stress or trust crosses the line, the TARDIS fires
`unwilling_to_fly`, but it only refuses if one of the actions there says so. An empty `unwilling_to_fly`, or none at
all, means a TARDIS that always flies no matter how it feels.

:::

## 3. Give it some reactions

Let's make it flinch when it sees the mallet, and shock whoever hits it.

```json title="data/example_addon/tardis_personality/example_personality.json"
{
  "how_common": 10,
  "refuses_to_fly_when": { "stress_above": 50 },
  "mallet": { "fear_needed_to_obey": 70 },
  "on": {
    "unwilling_to_fly": [
      "refuse",
      { "type": "add_stress", "amount": 3 },
      "reveal"
    ],
    "mallet_seen": [
      { "type": "sound", "sound": "gallifreyan_chronicles:stop_demat", "volume": 0.4, "pitch": 1.6 },
      { "type": "message", "key": "mallet_seen_flinch" }
    ],
    "mallet_hit": [
      { "type": "shock", "range": 4, "damage": 1 }
    ]
  }
}
```

A few things worth pointing out:

- Actions run top to bottom. When it refuses to fly it also gets a bit more stressed, then `reveal` tells the crew which
  personality it has (it's hidden until then).
- An action with no settings can be written as just its name in quotes, like `"refuse"`. If it has settings, it's an
  object with a `"type"`.
- `mallet_seen_flinch` is one of the mod's own messages. You can add your own, see
  [custom messages](reactions/actions.md#custom-messages).

## 4. Load it and try it

Back in the game, run:

```text
/reload
```

If nothing complains in chat, it loaded. If something's wrong, check [When it won't load](troubleshooting.md). The error
says exactly which line is the problem.

New TARDISes now have a chance of rolling `example_personality`, but you don't want to keep making TARDISes until you get lucky.
Stand in your TARDIS and get its id:

```text
/gc id
```

Then force the personality onto it, and crank its stress up to test. These need cheats on (see
[Commands](basics.md#commands)):

```text
/gc tardis <id> data mind personality example_addon:example_personality
/gc tardis <id> data mind stress 80
```

Now try taking off. The lever should snap back. Hit the console with the mallet and you should get zapped.

`/gc tardis <id> mind inspect` shows what the mind is currently feeling, which helps when something isn't doing what
you expected.

When it gets discovered, the pop-up shows "Example Personality" with no description. To give it a proper name, add a
language file:

```json title="assets/example_addon/lang/en_us.json"
{
  "discovery.example_addon.personality.example_personality": "Grumpy",
  "discovery.example_addon.personality.example_personality.desc": "Sulks when it's stressed. Don't hit it."
}
```

That goes in `example_addon/assets/example_addon/lang/`, next to the `data` folder. Press F3 and T to reload it.

## 5. Make it a bit smarter

Right now it shocks *everyone* who hits it. Maybe it shouldn't shock its owner. That's what `if` is for:

```json
"mallet_hit": [
  { "type": "shock", "range": 4, "damage": 1, "if": "not is_owner" }
]
```

Or it could only shock people some of the time:

```json
"mallet_hit": [
  { "type": "shock", "range": 4, "damage": 1, "chance": 0.5 }
]
```

When one action isn't enough, there are blocks for "do this, otherwise do that" and "pick one of these at random".
They're all on [Ifs, chances and random picks](reactions/logic.md), and the list of things you can check is on
[Conditions](reactions/conditions.md).

## Where next

- [Things you can add](content/index.md) lists the other kinds of addon content.
- [How a TARDIS thinks](mind/overview.mdx) explains stress, trust and fear, so your reactions make sense.
- [Events](events/index.mdx) has everything a TARDIS can react to.
- [Actions](reactions/actions.md) has everything it can do about it.
- [Examples](examples.md) has a few complete personalities to pull apart.
