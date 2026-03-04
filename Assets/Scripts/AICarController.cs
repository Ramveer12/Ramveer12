using UnityEngine;

[RequireComponent(typeof(Rigidbody))]
public class AICarController : MonoBehaviour
{
    [SerializeField] private Transform[] waypoints;
    [SerializeField] private float maxSpeed = 30f;
    [SerializeField] private float acceleration = 14f;
    [SerializeField] private float steering = 2.5f;
    [SerializeField] private float waypointReachDistance = 5f;

    private int targetWaypoint;
    private Rigidbody rb;

    private void Awake()
    {
        rb = GetComponent<Rigidbody>();
    }

    private void FixedUpdate()
    {
        if (waypoints == null || waypoints.Length == 0)
        {
            return;
        }

        Transform target = waypoints[targetWaypoint];
        Vector3 toTarget = (target.position - transform.position);
        Vector3 flatTarget = new Vector3(toTarget.x, 0f, toTarget.z).normalized;

        Quaternion desiredRotation = Quaternion.LookRotation(flatTarget, Vector3.up);
        rb.MoveRotation(Quaternion.Slerp(rb.rotation, desiredRotation, steering * Time.fixedDeltaTime));

        if (rb.velocity.magnitude < maxSpeed)
        {
            rb.AddForce(transform.forward * acceleration, ForceMode.Acceleration);
        }

        if (toTarget.magnitude <= waypointReachDistance)
        {
            targetWaypoint = (targetWaypoint + 1) % waypoints.Length;
        }
    }
}
