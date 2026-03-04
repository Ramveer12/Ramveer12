# Unity Car Racing Game (Windows/WebGL Ready)

This repository now contains a ready-to-build Unity C# racing game template with core gameplay features implemented:

- Keyboard driving controls (`WASD` + Arrow Keys)
- Lap counter (checkpoint-driven)
- Speed boost pickup
- AI opponents (waypoint racing)
- Score and race HUD display

## Repository Contents

- `Assets/Scripts/CarController.cs` — player driving and boost runtime.
- `Assets/Scripts/LapCounter.cs` — race progression and finishing logic.
- `Assets/Scripts/CheckpointTrigger.cs` — checkpoint trigger integration.
- `Assets/Scripts/BoostPickup.cs` — boost collectible and respawn.
- `Assets/Scripts/AICarController.cs` — AI waypoint navigation.
- `Assets/Scripts/RaceHUD.cs` — lap/speed/score UI.
- `Packages/manifest.json` — package dependencies.

## Unity Version

Recommended Unity Editor: **2022.3 LTS** or newer.

## Required Assets

This repo intentionally avoids copyrighted third-party assets. You can use:

- **Unity Asset Store**: free car + track packs
- **Kenney Racing Kit**: https://kenney.nl/assets (free, permissive)
- **Polygon starter packs** from Synty/other vendors if licensed

> If you already have a source repository with assets, copy those meshes/materials/audio into `Assets/` while preserving license terms.

## Step-by-Step Setup (from empty scene)

1. Open this folder in Unity Hub (`Add project from disk`).
2. Create a scene named `MainRace` in `Assets/Scenes/`.
3. Add a ground/track mesh with colliders.
4. Create a player car:
   - Add a car GameObject with `Rigidbody`, `BoxCollider`, and `CarController`.
   - Adjust mass to ~1200 and drag to ~0.
5. Add lap system:
   - Add 4 checkpoint trigger objects around the track.
   - Set `CheckpointTrigger.checkpointIndex` values in order `0..3`.
   - Add `LapCounter` to player car and set `checkpointCount = 4`, `totalLaps = 3`.
6. Add boost pickup:
   - Create pickup object with trigger collider + `BoostPickup`.
7. Add AI opponents:
   - Create waypoint objects in order around track.
   - Duplicate car prefabs and attach `AICarController`.
   - Assign waypoints array for each AI.
8. Build HUD:
   - Create Canvas with 4 `Text` elements: Lap, Speed, Score, Status.
   - Add `RaceHUD` to a scene object and wire references.
9. Set build scene:
   - `File > Build Settings > Add Open Scenes`.
10. Build for target:
   - **Windows EXE**: `Build Settings > PC, Mac & Linux Standalone > Target Platform Windows > Build`
   - **WebGL**: `Build Settings > WebGL > Build`

## Controls

- `W` / `Up Arrow`: accelerate
- `S` / `Down Arrow`: reverse/brake
- `A` / `Left Arrow`: steer left
- `D` / `Right Arrow`: steer right

## Dependencies / Packages

Included in `Packages/manifest.json`:

- `com.unity.ugui`
- `com.unity.textmeshpro`
- core Unity modules (physics, UI, audio, AI)

If Unity prompts package restore, click **Install/Resolve**.

## Run Locally

1. Open `MainRace` scene.
2. Press **Play** in Unity Editor.
3. Drive through checkpoints in order and complete 3 laps to finish.

## Build Output

- Windows build creates `GameName.exe` + data folder.
- WebGL build creates `index.html` and `Build/` artifacts deployable to static hosting.
