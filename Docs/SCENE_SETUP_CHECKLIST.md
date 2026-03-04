# Scene Setup Checklist

Use this checklist to ensure a playable build without null-reference errors.

## Player Car
- [ ] Rigidbody attached.
- [ ] CarController attached.
- [ ] LapCounter attached.
- [ ] Collider exists and is not trigger.

## Track and Race Flow
- [ ] All checkpoints have trigger colliders.
- [ ] `CheckpointTrigger` is attached to each checkpoint.
- [ ] Checkpoint indices are sequential (0 to N-1).
- [ ] `LapCounter.checkpointCount` equals N.

## Boost
- [ ] Pickup has collider set to trigger.
- [ ] Pickup has MeshRenderer.
- [ ] `BoostPickup` attached.

## AI
- [ ] At least one AI car with Rigidbody and collider.
- [ ] `AICarController` attached.
- [ ] Waypoints assigned in order.

## HUD
- [ ] Canvas exists.
- [ ] 4 Text components assigned to RaceHUD references.
- [ ] `playerCar` and `lapCounter` references are assigned.

## Build
- [ ] Scene added in Build Settings.
- [ ] Target platform selected (Windows/WebGL).
- [ ] Build succeeds with no console errors.
