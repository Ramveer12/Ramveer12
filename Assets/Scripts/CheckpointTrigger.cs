using UnityEngine;

public class CheckpointTrigger : MonoBehaviour
{
    [SerializeField] private int checkpointIndex;

    private void OnTriggerEnter(Collider other)
    {
        LapCounter lapCounter = other.GetComponent<LapCounter>();
        if (lapCounter != null)
        {
            lapCounter.RegisterCheckpoint(checkpointIndex);
        }
    }
}
