---
title: Java addons
sidebar_label: Getting started
---

A Java addon is a normal mod that also has an `addon.json` and an entry class that implements `GCAddon`. The mod finds
it, checks its `addon.json`, and calls it during startup with an `AddonContext` it can register things with.

One jar can work on both NeoForge and Fabric. The addon compiles against plain Minecraft and the mod's **common** jar,
with no loader code, and carries the metadata files for both loaders.

## Project layout

```
example_addon/
├── settings.gradle
├── build.gradle
├── gradle.properties
├── libs/
│   ├── gallifreyan-chronicles-common-26.4-<version>.jar
│   ├── gallifreyan-chronicles-neoforge-26.4-<version>.jar
│   └── gallifreyan-chronicles-fabric-26.4-<version>.jar
├── addon/
│   ├── build.gradle
│   └── src/main/
│       ├── java/com/example/exampleaddon/ExampleAddon.java
│       └── resources/
│           ├── addon.json
│           ├── fabric.mod.json
│           ├── META-INF/neoforge.mods.toml
│           ├── pack.mcmeta
│           └── assets/example_addon/...
├── neoforge/build.gradle
└── fabric/build.gradle
```

`addon/` is the addon itself. `neoforge/` and `fabric/` only start test games and aren't shipped. The NeoForge and
Fabric jars in `libs/` are only needed for those test games.

Put the mod's jars in `libs/`. They're only compiled against. They never end up inside your addon.

## The build files

```properties title="gradle.properties"
addon_id=example_addon
addon_version=1.0.0
minecraft_version=26.4
neo_form_version=26.4-1
java_version=25
fabric_loader_version=0.20.1
fabric_version=0.169.3+26.4
neoforge_version=26.4.0.25-beta
geckolib_version=5.6-alpha-1-gc.2
```

Use the versions the mod you're building against was made with.

```groovy title="settings.gradle"
pluginManagement {
    repositories {
        gradlePluginPortal()
        mavenCentral()
        maven { url = uri('https://maven.fabricmc.net') }
        maven { url = uri('https://maven.neoforged.net/releases') }
    }
}

plugins {
    id 'org.gradle.toolchains.foojay-resolver-convention' version '1.0.0'
}

rootProject.name = 'example_addon'

include 'addon', 'fabric', 'neoforge'
```

```groovy title="build.gradle"
allprojects {
    group = 'com.example.exampleaddon'
    version = addon_version
}

ext.findModJar = { String kind ->
    def found = (file('libs').listFiles() ?: []).findAll {
        it.name.endsWith('.jar') && !it.name.endsWith('-sources.jar') && !it.name.endsWith('-javadoc.jar') &&
                (it.name == "gallifreyan_chronicles-${kind}.jar" || it.name.startsWith("gallifreyan-chronicles-${kind}-"))
    }.sort { -it.lastModified() }
    return found ? found.first() : file("libs/gallifreyan_chronicles-${kind}.jar")
}
```

```groovy title="addon/build.gradle"
plugins {
    id 'java'
    id 'net.neoforged.moddev' version '2.0.147'
}

repositories {
    mavenCentral()
    maven { url = uri('https://maven.fabricmc.net') }
}

neoForge {
    neoFormVersion = neo_form_version
}

java {
    toolchain {
        languageVersion = JavaLanguageVersion.of(java_version as int)
    }
}

def gcJar = rootProject.findModJar('common')

tasks.named('compileJava') {
    doFirst {
        if (!gcJar.exists()) throw new GradleException("Put the Gallifreyan Chronicles common jar in libs/ first")
    }
}

dependencies {
    compileOnly files(gcJar)
    compileOnly 'net.fabricmc:sponge-mixin:0.17.3+mixin.0.8.7'
}

jar {
    archiveBaseName = addon_id
    archiveVersion = addon_version
}
```

`moddev` in NeoForm mode gives you plain, unmodded Minecraft with Mojang's names to compile against. The mixin
dependency is only the annotations. Both loaders provide Mixin at run time.

## The metadata

Three files describe the addon. **All three must use the same id.** The mod matches the loader's mod id to the
`addon.json` id, and if they differ, the addon's `requires` aren't checked.

```json title="addon/src/main/resources/addon.json"
{
  "id": "example_addon",
  "name": "Example Addon",
  "version": "1.0.0",
  "description": "An example addon.",
  "authors": ["you"],
  "api": 1,
  "requires": {
    "gallifreyan_chronicles": ">=0.1.0 <1.0.0"
  },
  "java": {
    "main": "com.example.exampleaddon.ExampleAddon"
  }
}
```

```json title="addon/src/main/resources/fabric.mod.json"
{
  "schemaVersion": 1,
  "id": "example_addon",
  "version": "1.0.0",
  "name": "Example Addon",
  "environment": "*",
  "custom": {
    "gallifreyan_chronicles:addon": "com.example.exampleaddon.ExampleAddon"
  },
  "mixins": ["example_addon.mixins.json"],
  "depends": {
    "gallifreyan_chronicles": "*",
    "minecraft": "~26.4"
  }
}
```

```toml title="addon/src/main/resources/META-INF/neoforge.mods.toml"
modLoader = "javafml"
loaderVersion = "[4,)"
license = "MIT"

[[mods]]
modId = "example_addon"
version = "1.0.0"
displayName = "Example Addon"

[modproperties.example_addon]
"gallifreyan_chronicles:addon" = "com.example.exampleaddon.ExampleAddon"

[[mixins]]
config = "example_addon.mixins.json"

[[dependencies.example_addon]]
modId = "gallifreyan_chronicles"
type = "required"
versionRange = "[0,)"
ordering = "AFTER"
side = "BOTH"

[[dependencies.example_addon]]
modId = "minecraft"
type = "required"
versionRange = "[26.4,26.5)"
ordering = "NONE"
side = "BOTH"
```

The `gallifreyan_chronicles:addon` property is what makes the mod treat your mod as an addon. It names the entry
class. Leave out the `mixins` lines if you have no mixins.

Also include a `pack.mcmeta`, the same as a [data addon's](../data-addons.md#packmcmeta). The example addon ships one
next to its `assets/`.

## The entry class

```java title="addon/src/main/java/com/example/exampleaddon/ExampleAddon.java"
package com.example.exampleaddon;

import net.minecraft.world.item.Item;
import uk.nbforge.gallifreyan_chronicles.addon.api.AddonContext;
import uk.nbforge.gallifreyan_chronicles.addon.api.GCAddon;

public class ExampleAddon implements GCAddon {
    private AddonContext context;
    private int takeOffs;

    @Override
    public void onInitialize(AddonContext context) {
        this.context = context;

        context.registerItem("example_item", Item::new);

        context.onTakeOff(tardis -> {
            takeOffs++;
            context.logger().info("Take-off number {}", takeOffs);
        });
    }

    @Override
    public void onShutdown() {
        context.logger().info("Shutting down after {} take-offs", takeOffs);
    }
}
```

The class needs a public constructor with no arguments.

`onInitialize` runs once, while the game is registering content, so `register...` calls work there and nowhere else.
If it throws, the addon is marked **Failed to start** on the Addons screen, the error goes to the log, and the game
carries on without it.

`onShutdown` runs when the game closes.

The item still needs its item model definition, model, texture and name. Those go in `assets/example_addon/` like in any mod:

```
assets/example_addon/items/example_item.json
assets/example_addon/models/item/example_item.json
assets/example_addon/textures/item/example_item.png
assets/example_addon/lang/en_us.json        { "item.example_addon.example_item": "Example Item" }
```

## Running it

The `neoforge` and `fabric` projects each start a test game with the mod and your addon. They copy the built jar into
`run/mods/` first.

```
./gradlew :neoforge:runClient
./gradlew :fabric:runClient
```

These need the mod's NeoForge or Fabric jar in `libs/`, plus GeckoLib (and Fabric API for Fabric), which the build files
pull in.

<details>
<summary><code>neoforge/build.gradle</code></summary>

```groovy
plugins {
    id 'java'
    id 'net.neoforged.moddev' version '2.0.147'
}

repositories {
    mavenCentral()
    maven { url = uri('https://maven.neoforged.net/releases') }
    maven { url = uri('https://dl.cloudsmith.io/public/geckolib3/geckolib/maven/') }
}

java {
    toolchain.languageVersion = JavaLanguageVersion.of(java_version as int)
}

def modJar = rootProject.findModJar('neoforge')

neoForge {
    version = neoforge_version
    runs {
        client {
            client()
            gameDirectory = layout.projectDirectory.dir('run')
        }
    }
}

dependencies {
    runtimeOnly files(modJar)
    runtimeOnly "com.geckolib:geckolib-neoforge-${minecraft_version}:${geckolib_version}"
}

tasks.register('installAddon', Copy) {
    dependsOn ':addon:jar'
    from project(':addon').tasks.named('jar').flatMap { it.archiveFile }
    into layout.projectDirectory.dir('run/mods')
}
tasks.matching { it.name == 'runClient' }.configureEach { dependsOn 'installAddon' }
```

</details>

<details>
<summary><code>fabric/build.gradle</code></summary>

```groovy
plugins {
    id 'java'
    id 'net.fabricmc.fabric-loom' version '1.18-SNAPSHOT'
}

repositories {
    mavenCentral()
    maven { url = uri('https://maven.fabricmc.net') }
    maven { url = uri('https://dl.cloudsmith.io/public/geckolib3/geckolib/maven/') }
}

java {
    toolchain.languageVersion = JavaLanguageVersion.of(java_version as int)
}

def modJar = rootProject.findModJar('fabric')

dependencies {
    minecraft "com.mojang:minecraft:${minecraft_version}"
    implementation "net.fabricmc:fabric-loader:${fabric_loader_version}"
    runtimeOnly files(modJar)
    runtimeOnly "net.fabricmc.fabric-api:fabric-api:${fabric_version}"
    runtimeOnly "com.geckolib:geckolib-fabric-${minecraft_version}:${geckolib_version}"
}

loom {
    runs {
        client {
            client()
            ideConfigGenerated(true)
        }
    }
}

tasks.register('installAddon', Copy) {
    dependsOn ':addon:jar'
    from project(':addon').tasks.named('jar').flatMap { it.archiveFile }
    into layout.projectDirectory.dir('run/mods')
}
tasks.matching { it.name == 'runClient' }.configureEach { dependsOn 'installAddon' }
```

</details>

To ship it, run `./gradlew :addon:jar` and hand out `addon/build/libs/example_addon-1.0.0.jar`.

## Mixins

The addon is loaded as a real mod, so mixins work the same as in any mod. Anything the [API](api.md) doesn't cover, you
can do with a mixin.

```json title="addon/src/main/resources/example_addon.mixins.json"
{
  "required": true,
  "minVersion": "0.8",
  "package": "com.example.exampleaddon.mixin",
  "compatibilityLevel": "JAVA_21",
  "mixins": ["ExampleMixin"],
  "injectors": {
    "defaultRequire": 0
  }
}
```

```java title="addon/src/main/java/com/example/exampleaddon/mixin/ExampleMixin.java"
package com.example.exampleaddon.mixin;

import net.minecraft.server.MinecraftServer;
import org.slf4j.LoggerFactory;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(MinecraftServer.class)
public abstract class ExampleMixin {
    @Inject(method = "stopServer", at = @At("HEAD"))
    private void example_addon$onStop(CallbackInfo ci) {
        LoggerFactory.getLogger("example_addon").info("The server is stopping");
    }
}
```

Mixing into the mod's own classes works too, but they can change between versions without warning. Prefer the API
where it covers what you need.
