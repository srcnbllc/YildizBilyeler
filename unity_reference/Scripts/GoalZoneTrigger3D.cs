using UnityEngine;

namespace StarMarbles.Gameplay
{
    public class GoalZoneTrigger3D : MonoBehaviour
    {
        public bool isEnemyGoal = true;
        private void OnTriggerEnter(Collider other)
        {
            if (other.CompareTag("StarCore"))
                Core.GameManager3D.Instance?.RegisterGoal(isEnemyGoal);
        }
    }
}
