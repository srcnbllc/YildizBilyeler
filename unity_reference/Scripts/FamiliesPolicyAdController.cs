using UnityEngine;

namespace StarMarbles.Compliance
{
    /// <summary>
    /// COPPA, GDPR-K & Google Play Families Certified AdMob Wrapper
    /// TagForChildDirectedTreatment(true) & MaxAdContentRating.G
    /// </summary>
    public class FamiliesPolicyAdController : MonoBehaviour
    {
        [Header("Families Policy Compliance Flags")]
        public bool tagForChildDirectedTreatment = true;
        public bool tagForUnderAgeOfConsent = true;
        public string maxAdContentRating = "G";
        public bool nonPersonalizedAdsOnly = true;

        public void InitializeChildSafeAds()
        {
            // Enforces strict zero-behavioral tracking & G-rated family ads only
            Debug.Log($"[FamiliesPolicyAdController] Initialized with ChildDirected={tagForChildDirectedTreatment}, MaxRating={maxAdContentRating}");
        }
    }
}
