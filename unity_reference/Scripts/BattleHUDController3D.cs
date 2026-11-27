using UnityEngine;
using UnityEngine.UI;
using TMPro;

namespace StarMarbles.UI
{
    public class BattleHUDController3D : MonoBehaviour
    {
        public TextMeshProUGUI scoreText;
        public TextMeshProUGUI timerText;
        public Image[] energySlotImages;
        public Color activeEnergyColor = new Color(1f, 0.85f, 0.1f);
        public Color emptyEnergyColor = new Color(0.2f, 0.25f, 0.35f);

        public Button heavyButton;
        public Button fastButton;
        public Button curveButton;
        public Button superShotButton;
        public Image superFillRing;
        public Gameplay.ToyRobotController3D playerRobot;

        private void Start()
        {
            if (Core.GameManager3D.Instance != null)
            {
                Core.GameManager3D.Instance.OnScoreUpdated += (p, e) => { if (scoreText != null) scoreText.text = $"{p} - {e}"; };
                Core.GameManager3D.Instance.OnTimerUpdated += (s) => {
                    if (timerText != null) timerText.text = $"{Mathf.FloorToInt(s / 60f):00}:{Mathf.FloorToInt(s % 60f):00}";
                };
            }

            if (playerRobot != null)
            {
                playerRobot.OnEnergyChanged += (cur, max) => {
                    int filled = Mathf.FloorToInt(cur);
                    for (int i = 0; i < energySlotImages.Length; i++)
                        energySlotImages[i].color = (i < filled) ? activeEnergyColor : emptyEnergyColor;
                };
                playerRobot.OnSuperChanged += (charge) => {
                    if (superFillRing != null) superFillRing.fillAmount = charge / 100f;
                    if (superShotButton != null) superShotButton.interactable = charge >= 100f;
                };

                heavyButton?.onClick.AddListener(() => playerRobot.SelectMarbleType(0));
                fastButton?.onClick.AddListener(() => playerRobot.SelectMarbleType(1));
                curveButton?.onClick.AddListener(() => playerRobot.SelectMarbleType(2));
                superShotButton?.onClick.AddListener(() => playerRobot.TriggerSuperShot());
            }
        }
    }
}
