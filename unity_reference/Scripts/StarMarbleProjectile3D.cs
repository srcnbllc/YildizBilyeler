using UnityEngine;

namespace StarMarbles.Gameplay
{
    public enum MarbleElementType { Heavy, Fast, Curve }

    [RequireComponent(typeof(Rigidbody), typeof(SphereCollider))]
    public class StarMarbleProjectile3D : MonoBehaviour
    {
        public MarbleElementType elementType;
        public bool isPlayerOwned;
        public float baseSpeed = 20f;
        public float massPower = 1.5f;
        public float curveForce = 0f;
        public float bankShotMultiplier = 1.5f;

        public GameObject clashSparkVfxPrefab;
        public GameObject bankShotTrailVfx;

        private Rigidbody rb;
        private Vector3 moveDirection;
        private Vector3 curveRightAxis;
        private bool hasBouncedOffWall = false;

        private void Awake() => rb = GetComponent<Rigidbody>();

        public void Initialize(Vector3 direction, MarbleElementType type, bool ownedByPlayer, float speed, float mass, float curve)
        {
            moveDirection = direction.normalized;
            elementType = type;
            isPlayerOwned = ownedByPlayer;
            baseSpeed = speed;
            massPower = mass;
            curveForce = curve;
            curveRightAxis = Vector3.Cross(Vector3.up, moveDirection).normalized;

            rb.mass = massPower;
            rb.linearVelocity = moveDirection * baseSpeed;
            Destroy(gameObject, 4.5f);
        }

        private void FixedUpdate()
        {
            if (Mathf.Abs(curveForce) > 0.01f)
                rb.AddForce(curveRightAxis * curveForce, ForceMode.Acceleration);
        }

        private void OnCollisionEnter(Collision collision)
        {
            if (collision.gameObject.CompareTag("ArenaWall") || collision.gameObject.CompareTag("ToyObstacle"))
            {
                if (!hasBouncedOffWall)
                {
                    hasBouncedOffWall = true;
                    massPower *= bankShotMultiplier;
                    rb.mass = massPower;
                    if (bankShotTrailVfx != null) bankShotTrailVfx.SetActive(true);
                }
                Vector3 reflected = Vector3.Reflect(moveDirection, collision.contacts[0].normal);
                moveDirection = new Vector3(reflected.x, 0f, reflected.z).normalized;
                rb.linearVelocity = moveDirection * baseSpeed * 1.15f;
            }
            else if (collision.gameObject.TryGetComponent<StarMarbleProjectile3D>(out var otherMarble))
            {
                if (otherMarble.isPlayerOwned != this.isPlayerOwned)
                {
                    SpawnClashVFX(collision.contacts[0].point);
                    if (this.massPower > otherMarble.massPower * 1.2f)
                        Destroy(otherMarble.gameObject);
                    else if (Mathf.Approximately(this.massPower, otherMarble.massPower))
                    {
                        Destroy(gameObject);
                        Destroy(otherMarble.gameObject);
                    }
                }
            }
            else if (collision.gameObject.CompareTag("StarCore"))
            {
                if (collision.rigidbody != null)
                {
                    Vector3 pushDir = (collision.transform.position - transform.position).normalized;
                    pushDir.y = 0f;
                    collision.rigidbody.AddForce(pushDir * (baseSpeed * massPower * 1.4f), ForceMode.Impulse);
                }
                SpawnClashVFX(collision.contacts[0].point);
                Destroy(gameObject, 0.05f);
            }
        }

        private void SpawnClashVFX(Vector3 pos)
        {
            if (clashSparkVfxPrefab != null)
                Destroy(Instantiate(clashSparkVfxPrefab, pos + Vector3.up * 0.3f, Quaternion.identity), 1.2f);
        }
    }
}
