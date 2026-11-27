using UnityEngine;

namespace StarMarbles.Gameplay
{
    /// <summary>
    /// 3D Stylized PBR Toy Robot Launcher with Bank-Shot Raycast Preview & 5-Cell Energy Magazine
    /// COPPA / Google Play Families Policy & Apple Kids Category Compliant
    /// </summary>
    public class ToyLauncher3D : MonoBehaviour
    {
        [Header("3D References")]
        public Transform launchPoint;
        public LineRenderer trajectoryLine;
        public Animator robotAnimator;

        [Header("Energy & Tactical Settings")]
        public float maxEnergy = 5f;
        public float currentEnergy = 5f;
        public float energyRegenInterval = 1.2f;
        public int selectedMarbleCost = 1;
        public float launchForce = 24f;
        public float bankShotMultiplier = 1.5f;

        private Vector3 dragStartWorld;
        private bool isAiming;

        private void Update()
        {
            if (currentEnergy < maxEnergy)
            {
                currentEnergy = Mathf.Min(maxEnergy, currentEnergy + (1f / energyRegenInterval) * Time.deltaTime);
            }

            HandleTouchInput();
        }

        private void HandleTouchInput()
        {
            if (Input.GetMouseButtonDown(0) && currentEnergy >= selectedMarbleCost)
            {
                isAiming = true;
                dragStartWorld = Input.mousePosition;
                if (trajectoryLine != null) trajectoryLine.enabled = true;
                robotAnimator?.SetBool("IsCharging", true);
            }
            else if (Input.GetMouseButton(0) && isAiming)
            {
                Vector3 delta = dragStartWorld - Input.mousePosition;
                Vector3 aimDir = new Vector3(delta.x, 0f, delta.y).normalized;
                DrawPreviewTrajectory(launchPoint.position, aimDir);
            }
            else if (Input.GetMouseButtonUp(0) && isAiming)
            {
                isAiming = false;
                if (trajectoryLine != null) trajectoryLine.enabled = false;
                robotAnimator?.SetBool("IsCharging", false);
                robotAnimator?.SetTrigger("Launch");

                Vector3 delta = dragStartWorld - Input.mousePosition;
                if (delta.magnitude > 25f)
                {
                    Vector3 aimDir = new Vector3(delta.x, 0f, delta.y).normalized;
                    LaunchMarble(aimDir);
                }
            }
        }

        private void DrawPreviewTrajectory(Vector3 origin, Vector3 direction)
        {
            if (trajectoryLine == null) return;
            trajectoryLine.positionCount = 3;
            trajectoryLine.SetPosition(0, origin);
            if (Physics.Raycast(origin, direction, out RaycastHit hit, 18f))
            {
                trajectoryLine.SetPosition(1, hit.point);
                Vector3 reflectDir = Vector3.Reflect(direction, hit.normal);
                trajectoryLine.SetPosition(2, hit.point + reflectDir * 6f);
            }
            else
            {
                trajectoryLine.SetPosition(1, origin + direction * 12f);
                trajectoryLine.SetPosition(2, origin + direction * 18f);
            }
        }

        private void LaunchMarble(Vector3 direction)
        {
            currentEnergy -= selectedMarbleCost;
            Debug.Log($"[3D Launcher] Launched marble in direction {direction}, remaining energy: {currentEnergy}");
        }
    }
}
