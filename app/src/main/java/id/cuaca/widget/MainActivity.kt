package id.cuaca.widget

import android.Manifest
import android.app.Activity
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.view.HapticFeedbackConstants
import android.view.WindowManager
import android.webkit.GeolocationPermissions
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject

@Suppress("DEPRECATION")
class MainActivity : Activity() {

    private lateinit var web: WebView
    private var geoCallback: GeolocationPermissions.Callback? = null
    private var geoOrigin: String? = null
    @Volatile private var insetTop = 0
    @Volatile private var insetBottom = 0

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        WindowCompat.setDecorFitsSystemWindows(window, false)
        window.statusBarColor = Color.TRANSPARENT
        window.navigationBarColor = Color.TRANSPARENT
        if (Build.VERSION.SDK_INT >= 28) {
            val lp = window.attributes
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
            window.attributes = lp
        }
        val ic = WindowCompat.getInsetsController(window, window.decorView)
        ic.isAppearanceLightStatusBars = false
        ic.isAppearanceLightNavigationBars = false

        // minta refresh rate tertinggi pada resolusi yang sama supaya animasi pegas tampil di 90/120 Hz
        val disp = windowManager.defaultDisplay
        val best = disp.supportedModes
            .filter { it.physicalWidth == disp.mode.physicalWidth && it.physicalHeight == disp.mode.physicalHeight }
            .maxByOrNull { it.refreshRate }
        if (best != null) {
            val lp = window.attributes
            lp.preferredDisplayModeId = best.modeId
            window.attributes = lp
        }

        web = WebView(this)
        web.setBackgroundColor(0xFF0E141C.toInt())
        web.overScrollMode = WebView.OVER_SCROLL_NEVER
        setContentView(web)
        // tinggi bilah status diketahui sejak awal supaya halaman tidak bergeser setelah tampil
        if (Build.VERSION.SDK_INT >= 30) {
            val b = windowManager.currentWindowMetrics.windowInsets.getInsetsIgnoringVisibility(
                android.view.WindowInsets.Type.systemBars() or android.view.WindowInsets.Type.displayCutout()
            )
            insetTop = b.top
            insetBottom = b.bottom
        }

        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.settings.setGeolocationEnabled(true)
        web.settings.allowFileAccess = false
        web.settings.mediaPlaybackRequiresUserGesture = true
        web.addJavascriptInterface(Bridge(), "Android")

        val loader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                loader.shouldInterceptRequest(request.url)

            override fun onPageFinished(view: WebView, url: String) {
                pushInsets()
            }
        }
        web.webChromeClient = object : WebChromeClient() {
            override fun onGeolocationPermissionsShowPrompt(origin: String, callback: GeolocationPermissions.Callback) {
                if (checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED) {
                    callback.invoke(origin, true, false)
                } else {
                    geoOrigin = origin
                    geoCallback = callback
                    requestPermissions(
                        arrayOf(Manifest.permission.ACCESS_COARSE_LOCATION, Manifest.permission.ACCESS_FINE_LOCATION), 7
                    )
                }
            }
        }

        ViewCompat.setOnApplyWindowInsetsListener(web) { _, insets ->
            val b = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            insetTop = b.top
            insetBottom = b.bottom
            pushInsets()
            insets
        }

        web.loadUrl("https://appassets.androidplatform.net/assets/index.html")
    }

    private fun pushInsets() {
        val d = resources.displayMetrics.density
        web.evaluateJavascript(
            "document.documentElement.style.setProperty('--sat','${insetTop / d}px');" +
                "document.documentElement.style.setProperty('--sab','${insetBottom / d}px');", null
        )
    }

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == 8) notifResult(grantResults.any { it == PackageManager.PERMISSION_GRANTED })
        if (requestCode == 7) {
            val ok = grantResults.any { it == PackageManager.PERMISSION_GRANTED }
            geoCallback?.invoke(geoOrigin, ok, false)
            geoCallback = null
        }
    }

    override fun onBackPressed() {
        web.evaluateJavascript("!!(window.__back && window.__back())") { r ->
            if (r != "true") finish()
        }
    }

    private fun notifResult(ok: Boolean) {
        web.evaluateJavascript("window.__notif&&window.__notif($ok)", null)
        if (ok) WeatherJob.sync(applicationContext)
    }

    /** Aplikasi sudah terbuka lalu widget kota lain atau notifikasi diketuk. */
    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        val k = intent.getStringExtra("city") ?: ""
        if (k.isNotEmpty()) web.evaluateJavascript("window.__go&&window.__go(${JSONObject.quote(k)})", null)
    }

    override fun onResume() { super.onResume(); web.onResume() }
    override fun onPause() { web.onPause(); super.onPause() }
    override fun onDestroy() { web.destroy(); super.onDestroy() }

    /** Dipanggil dari JavaScript untuk menyimpan pengaturan agar widget layar utama ikut kota yang sama. */
    inner class Bridge {
        /** Dibaca halaman sebelum gambar pertama; {} kalau belum diketahui. */
        @JavascriptInterface
        fun insets(): String {
            val d = resources.displayMetrics.density
            return if (insetTop == 0 && insetBottom == 0) "{}" else "{\"sat\":${insetTop / d},\"sab\":${insetBottom / d}}"
        }

        @JavascriptInterface
        fun saveSettings(json: String) {
            val sp = getSharedPreferences("cuaca", MODE_PRIVATE)
            val key = try {
                val o = JSONObject(json)
                "${o.optJSONArray("cities")}|${o.optString("unit")}|${o.optString("lang")}|${o.optString("glow")}|${o.optString("h24")}"
            } catch (e: Exception) { json }
            val changed = sp.getString("wkey", "") != key
            sp.edit().putString("settings", json).putString("wkey", key).apply()
            if (changed) WeatherWidget.refreshAll(applicationContext)
            WeatherJob.sync(applicationContext)
        }

        /** Kota yang diminta widget atau notifikasi saat aplikasi dibuka. */
        @JavascriptInterface
        fun startCity(): String = intent.getStringExtra("city") ?: ""

        @JavascriptInterface
        fun haptic() {
            runOnUiThread { web.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS) }
        }

        @JavascriptInterface
        fun askNotif() {
            runOnUiThread {
                if (Build.VERSION.SDK_INT < 33 || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) notifResult(true)
                else requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), 8)
            }
        }
    }
}
