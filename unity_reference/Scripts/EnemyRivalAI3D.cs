using UnityEngine;

namespace StarMarbles.AI
{
    public class EnemyRivalAI3D : MonoBehaviour
    {
        public Transform launchPoint;
        public Transform starCore;
        public Gameplay.StarMarbleProjectile3D enemyMarblePrefab;
        public float launchInterval = 2.4f;
        public float moveSpeed = 4.5f;
        private float timer;

        private void Update()
        {
            if (starCore == null) return;
            Vector3 targetPos = new Vector3(Mathf.Clamp(starCore.position.x, -5.5f, 5.5f), transform.position.y, transform.position.z);
            transform.position = Vector3.MoveTowards(transform.position, targetPos, moveSpeed * Time.deltaTime);

            timer += Time.deltaTime;
            if (timer >= launchInterval)
            {
                timer = 0f;
                if (enemyMarblePrefab != null)
                {
                    Vector3 dir = (starCore.position - launchPoint.position).normalized;
                    dir.y = 0f;
                    var proj = Instantiate(enemyMarblePrefab, launchPoint.position, Quaternion.identity);
                    proj.Initialize(dir, Gameplay.MarbleElementType.Fast, false, 19f, 1.2f, 0f);
                }
            }
        }
    }
}
