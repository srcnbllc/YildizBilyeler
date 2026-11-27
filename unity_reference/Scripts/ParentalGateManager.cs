using UnityEngine;
using UnityEngine.UI;
using System;

namespace StarMarbles.Compliance
{
    /// <summary>
    /// 9.2. Çocuk Politikalarına Uygun Ebeveyn Kapısı (Apple Kids Category Guideline 1.3 & Google Play Families Policy)
    /// </summary>
    public class ParentalGateManager : MonoBehaviour
    {
        public GameObject gatePanel;
        public Text questionText;
        public InputField answerInput;

        private int correctAnswer;
        private Action onGateSuccess;

        public void RequestParentalAccess(Action onSuccessCallback, bool isTurkish)
        {
            onGateSuccess = onSuccessCallback;
            int a = UnityEngine.Random.Range(4, 9);
            int b = UnityEngine.Random.Range(5, 9);
            correctAnswer = a * b;

            questionText.text = isTurkish
                ? $"Ebeveyn Doğrulaması: {a} x {b} kaçtır?"
                : $"Parent Check: What is {a} x {b}?";

            answerInput.text = "";
            gatePanel.SetActive(true);
        }

        public void VerifyAnswer()
        {
            if (int.TryParse(answerInput.text, out int userAnswer) && userAnswer == correctAnswer)
            {
                gatePanel.SetActive(false);
                onGateSuccess?.Invoke();
            }
            else
            {
                gatePanel.SetActive(false);
            }
        }
    }
}
