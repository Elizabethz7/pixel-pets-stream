
# Pixel Pets Stream

Customizable animated pixel pets designed for Twitch and StreamElements.

Based on CIGA Chat Pets, this project explores custom pixel-art characters, configurable animations, and interactive visual experiences for streaming environments.

<p align="center">
  <img src="./docs/assets/characters/alien/idle/idle_01.png"
       width="96"
       alt="Alien pixel pet">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-green" alt="Version">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E" alt="JavaScript">
  <img src="https://img.shields.io/badge/Twitch-9146FF" alt="Twitch">
  <img src="https://img.shields.io/badge/StreamElements-202020" alt="StreamElements">
</p>

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Playground](#playground)
- [Characters](#characters)
- [Configuration](#configuration)
- [Compatibility](#compatibility)
- [Versions](#versions)
- [Credits](#credits)
- [License](#license)

## Overview

Pixel Pets Stream is a collection of animated pixel-art companions designed to encourage viewer participation and enhance live streaming experiences.

The project builds upon CIGA Chat Pets, introducing custom character assets and interactive animation demonstrations while exploring new customization and rendering capabilities.

## Features

### Character Animation

- PNG sprite-based characters.
- Frame-based animation sequences.
- Idle and walking animation states.
- Horizontal movement.
- Automatic direction changes.

### Chat Interaction

- Chat-driven character spawning.
- Viewer username display.

### Character Customization

- Replaceable PNG sprite assets.
- Configurable character dimensions.
- Custom animation sequences.

### Playground Capabilities

- Real-time animation preview.
- Animation state selection.
- Adjustable movement speed.
- Adjustable character size.
- Automatic movement boundaries.
- Default settings restoration.
- Manifest-based character configuration.
- Image preloading.
- Responsive interface.
- No external runtime dependencies.

## Playground

Explore available characters, animations, and customization options directly in your browser.

The Playground operates independently of Twitch and StreamElements, providing a standalone environment for visual demonstrations.

[Open Playground](https://elizabethz7.github.io/pixel-pets-stream/)

## Characters

### Alien

A tiny green pixel-art companion introduced in the initial version of Pixel Pets Stream.

| Character | ID | Renderer | Idle Frames | Walk Frames |
| :---: | --- | --- | :---: | :---: |
| <img src="./docs/assets/characters/alien/idle/idle_01.png" width="64" alt="Alien"> | `alien` | PNG | 6 | 5 |

#### Available Animations

| Animation | Description | Frames | Default Preview FPS |
| --- | --- | :---: | :---: |
| Idle | Stationary character animation | 6 | 3 |
| Walk | Walking character animation | 5 | 8 |

## Configuration

### Character Manifest

Each character can define its animation assets and default preview settings through a JSON manifest.

| Property | Type | Description |
| --- | --- | --- |
| `id` | String | Unique character identifier. |
| `name` | String | Character display name. |
| `renderer` | String | Character rendering format. |
| `facingDirection` | String | Original sprite orientation. |
| `defaultSize` | Number | Default preview size in pixels. |
| `defaultWalkSpeed` | Number | Movement speed in pixels per second. |
| `animations` | Object | Available animation definitions. |
| `animations.*.fps` | Number | Animation frames per second. |
| `animations.*.frames` | Array | Ordered sprite frame paths. |

### Default Playground Settings

| Setting | Default | Unit |
| --- | :---: | --- |
| Character size | 64 | px |
| Movement speed | 60 | px/s |
| Idle frame rate | 3 | FPS |
| Walk frame rate | 8 | FPS |
| Initial animation | Walk | — |

## Compatibility

| Environment | Purpose |
| --- | --- |
| Twitch | Live chat interaction. |
| StreamElements | Custom widget execution. |
| OBS Studio | Streaming overlay integration. |
| Web Browser | Standalone animation Playground. |

## Versions

| Version | Edition | Description | Status |
| --- | --- | --- | --- |
| `v1.0.0` | Single Pet PNG | Initial customization, Alien character, and animation Playground. | In preparation |

## Credits

This project is based on the original CIGA Chat Pets implementation.

Pixel Pets Stream introduces custom character assets, animation previews, and additional customization capabilities.

## License

See the [LICENSE](./LICENSE) file for licensing
information.
