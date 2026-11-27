using UnityEngine;
using System;

namespace StarMarbles.Core
{
    public class GameManager3D : MonoBehaviour
    {
        public static GameManager3D Instance { get; private set; }

        [Header("Match Settings")]
        public int goalsToWin = 2; // Best of 3
        public float roundDuration = 75f; // 01:15

        [Header("Runtime State")]
        public int playerScore = 0;
        public int enemyScore = 0;
        public float currentTimer;
        public bool isMatchActive = false;

        [Header("References")]
        public Transform starCoreTransform;
        public Rigidbody starCoreRigidbody;
        public Vector3 arenaCenterPosition = Vector3.zero;

        public event Action<int, int> OnScoreUpdated;
        public event Action<float> OnTimerUpdated;
        public event Action<bool> OnMatchEnded;

        private void Awake()
        {
            if (Instance == null) Instance = this;
            else Destroy(gameObject);
        }

        private void Start() => StartMatch();

        public void StartMatch()
        {
            playerScore = 0;
            enemyScore = 0;
            currentTimer = roundDuration;
            isMatchActive = true;
            ResetStarCore();
            OnScoreUpdated?.Invoke(playerScore, enemyScore);
        }

        private void Update()
        {
            if (!isMatchActive) return;
            currentTimer -= Time.deltaTime;
            OnTimerUpdated?.Invoke(Mathf.Max(0f, currentTimer));
            if (currentTimer <= 0f) EvaluateTimeUpWinner();
        }

        public void RegisterGoal(bool scoredByPlayer)
        {
            if (!isMatchActive) return;
            if (scoredByPlayer) playerScore++;
            else enemyScore++;

            OnScoreUpdated?.Invoke(playerScore, enemyScore);

            if (playerScore >= goalsToWin || enemyScore >= goalsToWin)
            {
                isMatchActive = false;
                OnMatchEnded?.Invoke(playerScore > enemyScore);
            }
            else
            {
                ResetStarCore();
            }
        }

        private void EvaluateTimeUpWinner()
        {
            isMatchActive = false;
            bool playerAhead = starCoreTransform.position.z > arenaCenterPosition.z;
            OnMatchEnded?.Invoke(playerAhead);
        }

        public void ResetStarCore()
        {
            if (starCoreRigidbody != null)
            {
                starCoreRigidbody.linearVelocity = Vector3.zero;
                starCoreRigidbody.angularVelocity = Vector3.zero;
            }
            if (starCoreTransform != null)
            {
                starCoreTransform.position = arenaCenterPosition + Vector3.up * 0.5f;
            }
        }
    }
}
