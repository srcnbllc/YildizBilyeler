import UIKit
import AVFoundation
import Capacitor

/**
 * Yıldız Bilyeler: Büyük Turnuva (Star Marbles: Toy League) - iOS 15+ AppDelegate
 * Apple Kids Category (Ages 5-11) & COPPA/GDPR-K Compliant Container
 * - Zero third-party behavioral tracking SDKs
 * - Landscape Safe-Area (Dynamic Island / iPad 4:3) Orientation Support
 * - AVAudioSession WebAudio Unlock & Native Haptic Feedback Support
 */
@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        UIApplication.shared.isIdleTimerDisabled = true
        configureKidsSafeAudioSession()
        return true
    }

    private func configureKidsSafeAudioSession() {
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.ambient, mode: .default, options: [.mixWithOthers])
            try session.setActive(true)
        } catch {
            // Safe fallback if audio hardware is busy
        }
    }

    func applicationWillResignActive(_ application: UIApplication) {
        notifyWebViewLifecycle(functionName: "onMobileAppPause")
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
        notifyWebViewLifecycle(functionName: "onMobileAppPause")
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        configureKidsSafeAudioSession()
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        UIApplication.shared.isIdleTimerDisabled = true
        notifyWebViewLifecycle(functionName: "onMobileAppResume")
    }

    func applicationWillTerminate(_ application: UIApplication) {
    }

    func application(_ application: UIApplication, supportedInterfaceOrientationsFor window: UIWindow?) -> UIInterfaceOrientationMask {
        return [.landscapeLeft, .landscapeRight]
    }

    private func notifyWebViewLifecycle(functionName: String) {
        guard let rootVC = self.window?.rootViewController as? CAPBridgeViewController,
              let webView = rootVC.webView else {
            return
        }
        let js = "if (typeof window.\(functionName) === 'function') { window.\(functionName)(); }"
        DispatchQueue.main.async {
            webView.evaluateJavaScript(js, completionHandler: nil)
        }
    }
}
