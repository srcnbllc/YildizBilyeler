package com.starmarbles.toyleague;

import android.content.Context;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;
import java.util.Locale;

/**
 * Yıldız Bilyeler: Büyük Turnuva (Star Marbles: Toy League) - Android Native BridgeActivity
 * - Landscape Immersive Sticky Fullscreen & Safe-Area Display Cutout Support (API 34+)
 * - COPPA / Google Play Families Policy Compliant Native WebView Container
 * - Bilingual (TR / EN) Story Narrator TextToSpeech Bridge
 */
public class MainActivity extends BridgeActivity {
    private TextToSpeech nativeTts;
    private boolean isTtsReady = false;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS;
            } else {
                lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            }
            getWindow().setAttributes(lp);
        }

        applyImmersiveSticky();

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                try {
                    WebView webView = getBridge().getWebView();
                    if (webView != null) {
                        webView.post(() -> webView.evaluateJavascript(
                            "if (typeof window.handleAndroidBackButton === 'function') { window.handleAndroidBackButton(); }",
                            null
                        ));
                    }
                } catch (Exception e) {
                    finish();
                }
            }
        });

        try {
            WebView webView = getBridge().getWebView();
            if (webView != null) {
                webView.setVerticalScrollBarEnabled(false);
                webView.setHorizontalScrollBarEnabled(false);
                webView.setOverScrollMode(View.OVER_SCROLL_NEVER);

                WebSettings settings = webView.getSettings();
                settings.setMediaPlaybackRequiresUserGesture(false);
                settings.setDomStorageEnabled(true);
                settings.setDatabaseEnabled(true);
                settings.setSupportZoom(false);
                settings.setBuiltInZoomControls(false);
                settings.setDisplayZoomControls(false);
                settings.setTextZoom(100);

                initNativeTtsEngine();
                webView.addJavascriptInterface(new AndroidVoiceBridge(), "AndroidNativeTTS");
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private void initNativeTtsEngine() {
        try {
            nativeTts = new TextToSpeech(this, status -> {
                if (status == TextToSpeech.SUCCESS) {
                    isTtsReady = true;
                }
            });
        } catch (Exception ignored) {}
    }

    public class AndroidVoiceBridge {
        @JavascriptInterface
        public void speak(String text, String lang) {
            if (!isTtsReady || nativeTts == null || text == null || text.trim().isEmpty()) return;
            try {
                Locale targetLocale = (lang != null && lang.toLowerCase(Locale.ROOT).startsWith("en"))
                    ? Locale.US
                    : new Locale("tr", "TR");
                nativeTts.setLanguage(targetLocale);
                nativeTts.setPitch(1.02f);
                nativeTts.setSpeechRate(0.95f);
                nativeTts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "star_marbles_narrator");
            } catch (Exception ignored) {}
        }

        @JavascriptInterface
        public void stop() {
            if (nativeTts != null) {
                try {
                    nativeTts.stop();
                } catch (Exception ignored) {}
            }
        }

        @JavascriptInterface
        public void vibrate(int durationMs) {
            try {
                int safeDuration = Math.max(10, Math.min(durationMs, 400));
                Vibrator vib = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                if (vib != null && vib.hasVibrator()) {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        vib.vibrate(VibrationEffect.createOneShot(safeDuration, VibrationEffect.DEFAULT_AMPLITUDE));
                    } else {
                        vib.vibrate(safeDuration);
                    }
                }
            } catch (Exception ignored) {}
        }
    }

    @Override
    public void onPause() {
        try {
            if (nativeTts != null) {
                nativeTts.stop();
            }
            WebView webView = getBridge() != null ? getBridge().getWebView() : null;
            if (webView != null) {
                webView.post(() -> webView.evaluateJavascript(
                    "if (typeof window.onMobileAppPause === 'function') { window.onMobileAppPause(); }",
                    null
                ));
            }
        } catch (Exception ignored) {}
        super.onPause();
    }

    @Override
    public void onResume() {
        super.onResume();
        applyImmersiveSticky();
        try {
            WebView webView = getBridge() != null ? getBridge().getWebView() : null;
            if (webView != null) {
                webView.post(() -> webView.evaluateJavascript(
                    "if (typeof window.onMobileAppResume === 'function') { window.onMobileAppResume(); }",
                    null
                ));
            }
        } catch (Exception ignored) {}
    }

    @Override
    public void onDestroy() {
        if (nativeTts != null) {
            try {
                nativeTts.stop();
                nativeTts.shutdown();
            } catch (Exception ignored) {}
        }
        super.onDestroy();
    }

    private void applyImmersiveSticky() {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                WindowInsetsController controller = getWindow().getInsetsController();
                if (controller != null) {
                    controller.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                    controller.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                }
            } else {
                View decorView = getWindow().getDecorView();
                if (decorView != null) {
                    decorView.setSystemUiVisibility(
                        View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
                    );
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
