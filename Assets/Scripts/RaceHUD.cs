using UnityEngine;
using UnityEngine.UI;

public class RaceHUD : MonoBehaviour
{
    [SerializeField] private CarController playerCar;
    [SerializeField] private LapCounter lapCounter;
    [SerializeField] private Text lapText;
    [SerializeField] private Text speedText;
    [SerializeField] private Text scoreText;
    [SerializeField] private Text statusText;
    [SerializeField] private int totalLaps = 3;

    private float raceTime;
    private int score;
    private bool raceFinished;

    private void Start()
    {
        lapCounter.OnLapCompleted += HandleLapCompleted;
        lapCounter.OnRaceFinished += HandleRaceFinished;
        statusText.text = "GO!";
        Invoke(nameof(ClearStatus), 1.5f);
    }

    private void Update()
    {
        if (!raceFinished)
        {
            raceTime += Time.deltaTime;
            score = Mathf.RoundToInt((lapCounter.CurrentLap - 1) * 1000 + playerCar.CurrentSpeed * 2f + Mathf.Max(0f, 600f - raceTime));
        }

        lapText.text = $"Lap: {Mathf.Min(lapCounter.CurrentLap, totalLaps)}/{totalLaps}";
        speedText.text = $"Speed: {(playerCar.CurrentSpeed * 3.6f):0} km/h";
        scoreText.text = $"Score: {score}";
    }

    private void HandleLapCompleted(LapCounter counter)
    {
        statusText.text = counter.RaceFinished ? "FINISH!" : $"Lap {Mathf.Min(counter.CurrentLap - 1, totalLaps)} Complete";
        Invoke(nameof(ClearStatus), 1.5f);
    }

    private void HandleRaceFinished(LapCounter counter)
    {
        raceFinished = true;
        statusText.text = $"Finished! Final Score: {score}";
    }

    private void ClearStatus()
    {
        if (!raceFinished)
        {
            statusText.text = string.Empty;
        }
    }
}
