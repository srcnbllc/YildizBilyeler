using UnityEngine;

namespace StarMarbles.Gameplay
{
    /// <summary>
    /// 9.1. Bilye Fırlatma ve Çarpışma Fiziği (Unity 6 2D URP Cross-Platform C# Reference)
    /// COPPA / Families Policy Compliant Terminology: Launcher, Star Marble, Energy Orb, Super Shot.
    /// </summary>
    public class MarbleLauncherController : MonoBehaviour
    {
        [Header("Fırlatıcı Ayarları")]
        public GameObject starMarblePrefab;
        public Transform launchOriginPoint;
        public LineRenderer aimLine;
        public float launchForce = 18f;
        public float launchCooldown = 0.6f;

        [Header("Süper Vuruş")]
        public int hitsRequiredForSuper = 3;
        private int currentHits = 0;
        private float nextLaunchTime = 0f;
        private Vector2 aimDirection = Vector2.up;

        public void UpdateAim(Vector2 inputDirection)
        {
            if (inputDirection.sqrMagnitude > 0.05f)
            {
                aimDirection = inputDirection.normalized;
                float angle = Mathf.Atan2(aimDirection.y, aimDirection.x) * Mathf.Rad2Deg - 90f;
                transform.rotation = Quaternion.Euler(0, 0, angle);
                DrawAimLine();
            }
        }

        public void LaunchMarble(bool isSuperShot = false)
        {
            if (Time.time < nextLaunchTime && !isSuperShot) return;

            GameObject marble = Instantiate(starMarblePrefab, launchOriginPoint.position, Quaternion.identity);
            Rigidbody2D rb = marble.GetComponent<Rigidbody2D>();

            float finalForce = isSuperShot ? launchForce * 1.6f : launchForce;
            rb.AddForce(aimDirection * finalForce, ForceMode2D.Impulse);

            if (isSuperShot)
            {
                marble.transform.localScale *= 1.4f;
                currentHits = 0;
            }

            nextLaunchTime = Time.time + launchCooldown;
        }

        public void RegisterTargetHit()
        {
            currentHits = Mathf.Min(currentHits + 1, hitsRequiredForSuper);
        }

        public bool IsSuperReady() => currentHits >= hitsRequiredForSuper;

        private void DrawAimLine()
        {
            if (aimLine == null) return;
            aimLine.SetPosition(0, launchOriginPoint.position);
            aimLine.SetPosition(1, (Vector2)launchOriginPoint.position + aimDirection * 4f);
        }
    }
}
