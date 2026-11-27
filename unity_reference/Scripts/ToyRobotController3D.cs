using UnityEngine;
using System;

namespace StarMarbles.Gameplay
{
    public class ToyRobotController3D : MonoBehaviour
    {
        public Transform launchPoint;
        public Transform internalGearWheel;
        public LineRenderer trajectoryLine;
        public Animator animator;

        public float moveSpeed = 6.5f;
        public float minX = -6f, maxX = 6f;

        public int maxEnergySlots = 5;
        public float currentEnergy = 5f;
        public float regenPerSecond = 0.85f;
        public float superCharge = 0f;

        public StarMarbleProjectile3D heavyPrefab;
        public StarMarbleProjectile3D fastPrefab;
        public StarMarbleProjectile3D curvePrefab;

        public MarbleElementType selectedType = MarbleElementType.Fast;

        public event Action<float, int> OnEnergyChanged;
        public event Action<float> OnSuperChanged;

        private Vector3 dragStartScreen;
        private bool isAiming = false;

        private void Update()
        {
            if (internalGearWheel != null)
                internalGearWheel.Rotate(Vector3.forward, 90f * Time.deltaTime);

            if (currentEnergy < maxEnergySlots)
            {
                currentEnergy = Mathf.Min(maxEnergySlots, currentEnergy + regenPerSecond * Time.deltaTime);
                OnEnergyChanged?.Invoke(currentEnergy, maxEnergySlots);
            }

            HandleAimAndLaunch();
        }

        public void MoveHorizontal(float horizontalInput)
        {
            Vector3 pos = transform.position;
            pos.x = Mathf.Clamp(pos.x + horizontalInput * moveSpeed * Time.deltaTime, minX, maxX);
            transform.position = pos;
        }

        public void SelectMarbleType(int typeIndex) => selectedType = (MarbleElementType)typeIndex;
        private int GetEnergyCost(MarbleElementType type) => type == MarbleElementType.Heavy ? 2 : 1;

        private void HandleAimAndLaunch()
        {
            int cost = GetEnergyCost(selectedType);
            if (Input.GetMouseButtonDown(0) && currentEnergy >= cost)
            {
                isAiming = true;
                dragStartScreen = Input.mousePosition;
                if (trajectoryLine != null) trajectoryLine.enabled = true;
            }
            else if (Input.GetMouseButton(0) && isAiming)
            {
                Vector3 delta = dragStartScreen - Input.mousePosition;
                Vector3 dir = new Vector3(delta.x, 0f, Mathf.Max(40f, delta.y)).normalized;
                UpdateBounceTrajectory(launchPoint.position, dir);
            }
            else if (Input.GetMouseButtonUp(0) && isAiming)
            {
                isAiming = false;
                if (trajectoryLine != null) trajectoryLine.enabled = false;
                Vector3 delta = dragStartScreen - Input.mousePosition;
                if (delta.magnitude > 20f && currentEnergy >= cost)
                {
                    Vector3 dir = new Vector3(delta.x, 0f, Mathf.Max(40f, delta.y)).normalized;
                    LaunchMarble(dir, selectedType, cost);
                }
            }
        }

        private void UpdateBounceTrajectory(Vector3 origin, Vector3 dir)
        {
            if (trajectoryLine == null) return;
            trajectoryLine.positionCount = 3;
            trajectoryLine.SetPosition(0, origin);
            if (Physics.Raycast(origin, dir, out RaycastHit hit, 16f))
            {
                trajectoryLine.SetPosition(1, hit.point);
                Vector3 bounceDir = Vector3.Reflect(dir, hit.normal);
                trajectoryLine.SetPosition(2, hit.point + bounceDir * 7f);
            }
            else
            {
                trajectoryLine.SetPosition(1, origin + dir * 10f);
                trajectoryLine.SetPosition(2, origin + dir * 16f);
            }
        }

        private void LaunchMarble(Vector3 dir, MarbleElementType type, int cost)
        {
            currentEnergy -= cost;
            OnEnergyChanged?.Invoke(currentEnergy, maxEnergySlots);
            superCharge = Mathf.Min(100f, superCharge + 34f);
            OnSuperChanged?.Invoke(superCharge);
            animator?.SetTrigger("Launch");

            StarMarbleProjectile3D prefab = type switch
            {
                MarbleElementType.Heavy => heavyPrefab,
                MarbleElementType.Curve => curvePrefab,
                _ => fastPrefab
            };

            if (prefab != null)
            {
                var proj = Instantiate(prefab, launchPoint.position, Quaternion.identity);
                float speed = type == MarbleElementType.Fast ? 24f : (type == MarbleElementType.Heavy ? 14f : 18f);
                float mass = type == MarbleElementType.Heavy ? 2.5f : 1.1f;
                float curve = type == MarbleElementType.Curve ? 14f : 0f;
                proj.Initialize(dir, type, true, speed, mass, curve);
            }
        }

        public void TriggerSuperShot()
        {
            if (superCharge < 100f) return;
            superCharge = 0f;
            OnSuperChanged?.Invoke(superCharge);
            Vector3 forward = Vector3.forward;
            LaunchSuperPellet(Quaternion.Euler(0, -15f, 0) * forward);
            LaunchSuperPellet(forward);
            LaunchSuperPellet(Quaternion.Euler(0, 15f, 0) * forward);
        }

        private void LaunchSuperPellet(Vector3 dir)
        {
            if (heavyPrefab == null) return;
            var proj = Instantiate(heavyPrefab, launchPoint.position, Quaternion.identity);
            proj.Initialize(dir, MarbleElementType.Heavy, true, 26f, 3.0f, 0f);
        }
    }
}
