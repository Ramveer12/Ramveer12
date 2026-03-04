using System;
using UnityEngine;

public class LapCounter : MonoBehaviour
{
    [SerializeField] private int totalLaps = 3;
    [SerializeField] private int checkpointCount = 4;

    public int CurrentLap { get; private set; } = 1;
    public int NextCheckpointIndex { get; private set; }
    public bool RaceFinished { get; private set; }

    public event Action<LapCounter> OnLapCompleted;
    public event Action<LapCounter> OnRaceFinished;

    public void RegisterCheckpoint(int checkpointIndex)
    {
        if (RaceFinished || checkpointIndex != NextCheckpointIndex)
        {
            return;
        }

        NextCheckpointIndex++;

        if (NextCheckpointIndex < checkpointCount)
        {
            return;
        }

        NextCheckpointIndex = 0;
        CurrentLap++;
        OnLapCompleted?.Invoke(this);

        if (CurrentLap > totalLaps)
        {
            RaceFinished = true;
            OnRaceFinished?.Invoke(this);
        }
    }
}
