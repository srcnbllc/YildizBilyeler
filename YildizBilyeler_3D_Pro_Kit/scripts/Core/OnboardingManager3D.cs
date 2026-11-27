using UnityEngine;
using System;

namespace StarMarbles.Core
{
    /// <summary>
    /// Chapter 1 ("Ahşap Oyun Masası") 4-Step Slow-Motion Interactive Onboarding Controller
    /// </summary>
    public class OnboardingManager3D : MonoBehaviour
    {
        public enum TutorialStep
        {
            Step1_AimAndLaunch,
            Step2_MidAirBlockSlowMo,
            Step3_BankShotBonus,
            Step4_SuperGoal,
            Completed
        }

        public TutorialStep currentStep = TutorialStep.Step1_AimAndLaunch;
        public event Action<TutorialStep> OnStepChanged;

        public void AdvanceStep()
        {
            if (currentStep == TutorialStep.Completed) return;
            currentStep++;
            Time.timeScale = (currentStep == TutorialStep.Step2_MidAirBlockSlowMo) ? 0.2f : 1.0f;
            OnStepChanged?.Invoke(currentStep);
        }

        public void ResumeNormalTime()
        {
            Time.timeScale = 1.0f;
        }
    }
}
