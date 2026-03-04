using UnityEngine;

public class BoostPickup : MonoBehaviour
{
    [SerializeField] private float durationMultiplier = 1f;
    [SerializeField] private float respawnDelay = 5f;

    private Collider pickupCollider;
    private MeshRenderer pickupRenderer;

    private void Awake()
    {
        pickupCollider = GetComponent<Collider>();
        pickupRenderer = GetComponent<MeshRenderer>();
    }

    private void OnTriggerEnter(Collider other)
    {
        CarController car = other.GetComponent<CarController>();
        if (car == null)
        {
            return;
        }

        car.ActivateBoost(durationMultiplier);
        StartCoroutine(RespawnRoutine());
    }

    private System.Collections.IEnumerator RespawnRoutine()
    {
        pickupCollider.enabled = false;
        pickupRenderer.enabled = false;
        yield return new WaitForSeconds(respawnDelay);
        pickupCollider.enabled = true;
        pickupRenderer.enabled = true;
    }
}
