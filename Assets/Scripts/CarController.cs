using UnityEngine;

[RequireComponent(typeof(Rigidbody))]
public class CarController : MonoBehaviour
{
    [Header("Movement")]
    [SerializeField] private float acceleration = 18f;
    [SerializeField] private float reverseAcceleration = 10f;
    [SerializeField] private float maxSpeed = 40f;
    [SerializeField] private float steeringStrength = 120f;
    [SerializeField] private float drag = 0.08f;

    [Header("Boost")]
    [SerializeField] private float boostMultiplier = 1.8f;
    [SerializeField] private float boostDuration = 2.5f;

    private Rigidbody rb;
    private float boostTimer;
    private float throttleInput;
    private float steerInput;

    public float CurrentSpeed => rb != null ? rb.velocity.magnitude : 0f;

    private void Awake()
    {
        rb = GetComponent<Rigidbody>();
        rb.centerOfMass = new Vector3(0f, -0.6f, 0f);
    }

    private void Update()
    {
        throttleInput = Input.GetAxisRaw("Vertical");
        steerInput = Input.GetAxisRaw("Horizontal");

        if (boostTimer > 0f)
        {
            boostTimer -= Time.deltaTime;
        }
    }

    private void FixedUpdate()
    {
        float speedFactor = Mathf.Clamp01(rb.velocity.magnitude / maxSpeed);
        float steering = steeringStrength * (1f - (speedFactor * 0.5f));
        float effectiveMaxSpeed = boostTimer > 0f ? maxSpeed * boostMultiplier : maxSpeed;

        if (rb.velocity.magnitude < effectiveMaxSpeed)
        {
            if (throttleInput > 0f)
            {
                rb.AddForce(transform.forward * throttleInput * acceleration, ForceMode.Acceleration);
            }
            else if (throttleInput < 0f)
            {
                rb.AddForce(transform.forward * throttleInput * reverseAcceleration, ForceMode.Acceleration);
            }
        }

        rb.AddTorque(Vector3.up * steerInput * steering * Mathf.Sign(Vector3.Dot(transform.forward, rb.velocity.normalized == Vector3.zero ? transform.forward : rb.velocity.normalized)), ForceMode.Acceleration);

        Vector3 planarVelocity = new Vector3(rb.velocity.x, 0f, rb.velocity.z);
        rb.AddForce(-planarVelocity * drag, ForceMode.Acceleration);
    }

    public void ActivateBoost(float durationMultiplier = 1f)
    {
        boostTimer = boostDuration * Mathf.Max(0.2f, durationMultiplier);
    }
}
