package id.cuaca.widget

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.location.Location
import android.location.LocationManager
import android.os.Build
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.CountDownLatch
import java.util.concurrent.Executor
import java.util.concurrent.TimeUnit

/**
 * Lokasi untuk widget. Tanpa ini, kota "lokasi saya" di widget tetap di tempat terakhir aplikasi dibuka.
 * Memakai lokasi kira-kira (menara seluler dan Wi-Fi), bukan GPS, supaya hemat baterai.
 */
object Loc {
    private const val STEP = 2500f
    private const val EVERY = 10 * 60000L

    fun allowed(ctx: Context) = ctx.checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED

    /** Boleh membaca lokasi saat aplikasi tertutup. */
    fun always(ctx: Context) = allowed(ctx) && (Build.VERSION.SDK_INT < 29 ||
        ctx.checkSelfPermission(Manifest.permission.ACCESS_BACKGROUND_LOCATION) == PackageManager.PERMISSION_GRANTED)

    /** Pindahkan kota "lokasi saya" kalau HP sudah berpindah lebih dari 2,5 km. Dipanggil dari thread latar; true kalau berubah. */
    @Synchronized
    fun sync(ctx: Context, force: Boolean = false): Boolean {
        val sp = Store.prefs(ctx)
        if (!Store.settings(ctx).optBoolean("wloc", false) || !allowed(ctx)) return false
        val now = System.currentTimeMillis()
        if (!force && now - sp.getLong("loc_t", 0L) in 0..EVERY) return false
        val old = Store.cities(ctx).firstOrNull { it.key == "loc" } ?: return false
        val l = try { read(ctx) } catch (e: Exception) { null } ?: return false
        sp.edit().putLong("loc_t", now).apply()
        val d = FloatArray(1)
        Location.distanceBetween(old.lat.toDoubleOrNull() ?: 0.0, old.lon.toDoubleOrNull() ?: 0.0, l.latitude, l.longitude, d)
        if (d[0] < STEP) return false
        val lat = Math.round(l.latitude * 1000) / 1000.0
        val lon = Math.round(l.longitude * 1000) / 1000.0
        val name = place(lat, lon, Store.lang(ctx)) ?: "Lokasi saya"
        val me = JSONObject().put("name", name).put("lat", lat).put("lon", lon).put("loc", true).put("t", now)
        sp.edit().putString("loc_n", me.toString()).remove("wx_${old.lat},${old.lon}").remove("wx_${old.lat},${old.lon}_t").apply()
        // dibaca ulang tepat sebelum ditulis: aplikasi bisa saja baru menyimpan pengaturan
        sp.edit().putString("settings", merge(ctx, Store.settings(ctx)).toString()).apply()
        return true
    }

    /** Pasang lokasi terbaru dari widget ke pengaturan [s] kalau lebih baru daripada yang dimiliki halaman. */
    fun merge(ctx: Context, s: JSONObject): JSONObject {
        val me = try { JSONObject(Store.prefs(ctx).getString("loc_n", null) ?: return s) } catch (e: Exception) { return s }
        val a = s.optJSONArray("cities") ?: return s
        for (i in 0 until a.length()) {
            val c = a.getJSONObject(i)
            if (!c.optBoolean("loc", false) && c.optString("name") != "Lokasi saya") continue
            if (me.optLong("t") > c.optLong("t")) a.put(i, me)
            break
        }
        return s
    }

    private fun read(ctx: Context): Location? {
        val lm = ctx.getSystemService(LocationManager::class.java) ?: return null
        val best = lm.getProviders(true).mapNotNull { p -> try { lm.getLastKnownLocation(p) } catch (e: SecurityException) { null } }.maxByOrNull { it.time }
        if (best != null && System.currentTimeMillis() - best.time < 20 * 60000L) return best
        if (Build.VERSION.SDK_INT < 30 || !lm.isProviderEnabled(LocationManager.NETWORK_PROVIDER)) return best
        val done = CountDownLatch(1)
        var got: Location? = null
        lm.getCurrentLocation(LocationManager.NETWORK_PROVIDER, null, Executor { it.run() }) { got = it; done.countDown() }
        done.await(5, TimeUnit.SECONDS)
        return got ?: best
    }

    private fun place(lat: Double, lon: Double, l: String): String? = try {
        val c = URL("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=$lat&longitude=$lon&localityLanguage=$l").openConnection() as HttpURLConnection
        c.connectTimeout = 6000
        c.readTimeout = 6000
        val j = JSONObject(try { c.inputStream.bufferedReader().use { it.readText() } } finally { c.disconnect() })
        listOf("locality", "city", "principalSubdivision").map { j.optString(it) }.firstOrNull { it.isNotEmpty() }
    } catch (e: Exception) { null }
}
