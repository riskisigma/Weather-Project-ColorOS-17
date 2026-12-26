package id.cuaca.widget

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.util.Locale

/** Satu kota tersimpan. [key] = "loc" untuk lokasi saat ini, selain itu "lat,lon" persis seperti di aplikasi. */
data class City(val key: String, val name: String, val lat: String, val lon: String)

data class Hour(val time: String, val temp: Double, val code: Int, val day: Boolean, val pop: Int)
data class Day(val date: String, val code: Int, val hi: Double, val lo: Double, val pop: Int)

/** Data cuaca satu kota, dipakai widget dan notifikasi. Suhu selalu Celsius; ubah dengan [Store.temp]. */
data class Wx(
    val city: String, val temp: Double, val code: Int, val day: Boolean, val time: String,
    val hours: List<Hour>, val days: List<Day>
)

object Store {
    val LANGS = listOf("id", "en", "ms", "es", "zh", "ja")

    fun prefs(ctx: Context) = ctx.getSharedPreferences("cuaca", Context.MODE_PRIVATE)

    fun settings(ctx: Context): JSONObject =
        try { JSONObject(prefs(ctx).getString("settings", null) ?: "{}") } catch (e: Exception) { JSONObject() }

    fun lang(ctx: Context): String {
        val l = settings(ctx).optString("lang", "")
        if (LANGS.contains(l)) return l
        val sys = Locale.getDefault().language
        return if (LANGS.contains(sys)) sys else "en"
    }

    fun cities(ctx: Context): List<City> {
        val a = settings(ctx).optJSONArray("cities") ?: return emptyList()
        val lg = lang(ctx)
        val out = ArrayList<City>()
        for (i in 0 until a.length()) {
            val c = a.getJSONObject(i)
            val raw = c.optString("name")
            val loc = c.optBoolean("loc", false) || raw == "Lokasi saya"
            // optString menjaga angka sama dengan yang ditulis JavaScript
            val lat = c.optString("lat")
            val lon = c.optString("lon")
            val name = if (raw == "Lokasi saya") Txt.myLoc(lg) else raw.substringBefore(',')
            out.add(City(if (loc) "loc" else "$lat,$lon", name, lat, lon))
        }
        return out
    }

    fun temp(ctx: Context, c: Double): Int =
        Math.round(if (settings(ctx).optString("unit", "C") == "F") c * 9 / 5 + 32 else c).toInt()

    /** Kota untuk widget [id]; kota pertama kalau belum dipilih atau kotanya sudah dihapus. */
    fun cityFor(ctx: Context, id: Int): City? {
        val all = cities(ctx)
        val k = prefs(ctx).getString("w_$id", "") ?: ""
        return all.firstOrNull { it.key == k } ?: all.firstOrNull()
    }

    fun key(c: City) = "wx_${c.lat},${c.lon}"

    /** Data mentah terakhir satu kota, dari widget sendiri atau dari aplikasi. */
    fun body(ctx: Context, c: City): String? = prefs(ctx).getString(key(c), null)

    /** Umur data yang masih dipakai ulang: 25 menit, tengah malam atau mode hemat baterai 2 jam. */
    private fun keep(ctx: Context): Long {
        val h = java.util.Calendar.getInstance().get(java.util.Calendar.HOUR_OF_DAY)
        val save = ctx.getSystemService(android.os.PowerManager::class.java)?.isPowerSaveMode == true
        return if (save || h < 5) 7200000L else 1500000L
    }

    /** Ambil dari jaringan; kalau gagal pakai data tersimpan. Data yang masih baru dipakai ulang, termasuk yang baru diunduh aplikasi. */
    fun load(ctx: Context, c: City, fresh: Boolean = false): Wx? {
        val sp = prefs(ctx)
        val k = key(c)
        val old = sp.getString(k, null)
        val age = System.currentTimeMillis() - sp.getLong(k + "_t", 0L)
        if (old != null && age in 0..(if (fresh) 600000L else keep(ctx))) parse(c, old)?.let { return it }
        try {
            val url = URL(
                "https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}" +
                    "&current=temperature_2m,weather_code,is_day" +
                    "&hourly=temperature_2m,weather_code,is_day,precipitation_probability,apparent_temperature,relative_humidity_2m,wind_speed_10m,uv_index,cloud_cover,precipitation,visibility" +
                    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
                    "&timezone=auto&forecast_days=6&forecast_hours=36"
            )
            val conn = url.openConnection() as HttpURLConnection
            conn.connectTimeout = 10000
            conn.readTimeout = 10000
            var body = try { conn.inputStream.bufferedReader().use { it.readText() } } finally { conn.disconnect() }
            val w = parse(c, body)
            // AQI per jam hanya diunduh aplikasi; yang lama tetap dipakai
            if (old != null) try { JSONObject(old).optJSONObject("aqh")?.let { body = JSONObject(body).put("aqh", it).toString() } } catch (e: Exception) { }
            if (w != null) {
                sp.edit().putString(k, body).putLong(k + "_t", System.currentTimeMillis()).apply()
                return w
            }
        } catch (e: Exception) {
            // tanpa koneksi: lanjut ke data tersimpan
        }
        return if (old != null) parse(c, old) else null
    }

    private fun num(a: JSONArray?, i: Int, d: Double): Double = if (a == null || a.isNull(i)) d else a.getDouble(i)

    fun parse(c: City, body: String): Wx? = try {
        val j = JSONObject(body)
        val cur = j.getJSONObject("current")
        val h = j.getJSONObject("hourly")
        val d = j.getJSONObject("daily")
        val now = cur.getString("time")
        val ht = h.getJSONArray("time")
        val hours = ArrayList<Hour>()
        for (i in 0 until ht.length()) {
            val tt = ht.getString(i)
            if (tt < now.take(13)) continue
            if (hours.size >= 24) break
            hours.add(
                Hour(
                    tt, num(h.getJSONArray("temperature_2m"), i, 0.0), num(h.getJSONArray("weather_code"), i, 0.0).toInt(),
                    num(h.getJSONArray("is_day"), i, 1.0) == 1.0, num(h.optJSONArray("precipitation_probability"), i, 0.0).toInt()
                )
            )
        }
        val dt = d.getJSONArray("time")
        val days = ArrayList<Day>()
        for (i in 0 until dt.length()) days.add(
            Day(
                dt.getString(i), num(d.getJSONArray("weather_code"), i, 0.0).toInt(),
                num(d.getJSONArray("temperature_2m_max"), i, 0.0), num(d.getJSONArray("temperature_2m_min"), i, 0.0),
                num(d.optJSONArray("precipitation_probability_max"), i, 0.0).toInt()
            )
        )
        Wx(c.name, cur.getDouble("temperature_2m"), cur.getInt("weather_code"), cur.getInt("is_day") == 1, now, hours, days)
    } catch (e: Exception) { null }
}

/** Teks 6 bahasa untuk widget dan notifikasi (urutan sama dengan [Store.LANGS]). */
object Txt {
    private val LABELS = mapOf(
        "id" to arrayOf("Cerah", "Cerah berawan", "Berawan sebagian", "Mendung", "Berkabut", "Gerimis", "Hujan ringan", "Hujan sedang", "Hujan lebat", "Salju", "Hujan lokal", "Hujan deras", "Badai petir"),
        "en" to arrayOf("Clear", "Mostly clear", "Partly cloudy", "Overcast", "Foggy", "Drizzle", "Light rain", "Moderate rain", "Heavy rain", "Snow", "Showers", "Heavy showers", "Thunderstorm"),
        "ms" to arrayOf("Cerah", "Cerah berawan", "Separa berawan", "Mendung", "Berkabus", "Renyai-renyai", "Hujan ringan", "Hujan sederhana", "Hujan lebat", "Salji", "Hujan kawasan", "Hujan lebat", "Ribut petir"),
        "es" to arrayOf("Despejado", "Mayormente despejado", "Parcialmente nublado", "Nublado", "Niebla", "Llovizna", "Lluvia ligera", "Lluvia moderada", "Lluvia intensa", "Nieve", "Chubascos", "Chubascos fuertes", "Tormenta"),
        "zh" to arrayOf("晴", "大致晴朗", "多云", "阴", "雾", "毛毛雨", "小雨", "中雨", "大雨", "雪", "阵雨", "强阵雨", "雷暴"),
        "ja" to arrayOf("快晴", "晴れ時々曇り", "一部曇り", "曇り", "霧", "霧雨", "弱い雨", "雨", "強い雨", "雪", "にわか雨", "激しいにわか雨", "雷雨")
    )

    private fun pick(l: String, vararg s: String): String = s[Math.max(0, Store.LANGS.indexOf(l))]

    fun label(l: String, c: Int): String {
        val a = LABELS[l] ?: LABELS.getValue("en")
        return a[when {
            c == 0 -> 0
            c == 1 -> 1
            c == 2 -> 2
            c == 3 -> 3
            c == 45 || c == 48 -> 4
            c in 51..57 -> 5
            c == 61 || c == 66 -> 6
            c == 63 || c == 67 -> 7
            c == 65 -> 8
            c in 71..77 || c == 85 || c == 86 -> 9
            c == 80 || c == 81 -> 10
            c == 82 -> 11
            else -> 12
        }]
    }

    fun kind(c: Int, day: Boolean): String = when {
        c == 0 -> if (day) "sun" else "moon"
        c == 1 || c == 2 -> if (day) "part" else "partn"
        c == 3 -> "cloud"
        c == 45 || c == 48 -> "fog"
        c == 65 || c == 82 -> "heavy"
        c in 51..67 || c in 80..81 -> "rain"
        c in 71..77 || c == 85 || c == 86 -> "snow"
        else -> "storm"
    }

    fun wet(c: Int) = c in 51..67 || c in 80..82 || c >= 95

    fun myLoc(l: String) = pick(l, "Lokasi saya", "My location", "Lokasi saya", "Mi ubicación", "我的位置", "現在地")
    fun open(l: String) = pick(l, "Buka aplikasi", "Open the app", "Buka aplikasi", "Abre la app", "请打开应用", "アプリを開く")
    fun tomorrow(l: String) = pick(l, "Besok", "Tomorrow", "Esok", "Mañana", "明天", "明日")
    fun acts(l: String) = pick(l, "Aktivitas hari ini", "Today's activities", "Aktiviti hari ini", "Actividades de hoy", "今日活动", "今日のアクティビティ")
    fun next(l: String) = pick(l, "Kota berikutnya", "Next city", "Bandar seterusnya", "Siguiente ciudad", "下一个城市", "次の都市")
    fun act(l: String, k: String) = when (k) {
        "run" -> pick(l, "Lari", "Running", "Berlari", "Correr", "跑步", "ランニング")
        "dry" -> pick(l, "Jemur baju", "Drying laundry", "Jemur baju", "Tender la ropa", "晾衣服", "洗濯物干し")
        "wash" -> pick(l, "Cuci motor", "Washing the bike", "Cuci motosikal", "Lavar la moto", "洗车", "洗車")
        "ride" -> pick(l, "Motoran", "Riding", "Menunggang motosikal", "Pasear en moto", "骑摩托", "ツーリング")
        else -> pick(l, "Buka jendela", "Opening windows", "Buka tingkap", "Abrir ventanas", "开窗通风", "窓を開ける")
    }
    fun why(l: String, k: String) = when (k) {
        "rain" -> pick(l, "Terlalu sering hujan", "Too rainy", "Terlalu kerap hujan", "Demasiada lluvia", "降雨太频繁", "雨が多すぎます")
        "hot" -> pick(l, "Terlalu panas", "Too hot", "Terlalu panas", "Demasiado calor", "太热", "暑すぎます")
        "cold" -> pick(l, "Terlalu dingin", "Too cold", "Terlalu sejuk", "Demasiado frío", "太冷", "寒すぎます")
        "uv" -> pick(l, "Sinar UV terlalu kuat", "UV is too strong", "Sinaran UV terlalu kuat", "Radiación UV muy alta", "紫外线过强", "紫外線が強すぎます")
        "aqi" -> pick(l, "Udara sedang tidak sehat", "Air quality is poor", "Udara tidak sihat", "Mala calidad del aire", "空气质量差", "空気が良くありません")
        "hum" -> pick(l, "Udara terlalu lembap", "Air is too humid", "Udara terlalu lembap", "Demasiada humedad", "空气太潮湿", "湿度が高すぎます")
        "wind" -> pick(l, "Angin terlalu kencang", "Too windy", "Angin terlalu kuat", "Demasiado viento", "风太大", "風が強すぎます")
        else -> pick(l, "Kabut tebal", "Dense fog", "Kabus tebal", "Niebla densa", "浓雾", "濃い霧")
    }
    fun now(l: String) = pick(l, "Kini", "Now", "Kini", "Ahora", "现在", "今")
    fun today(l: String) = pick(l, "Hari ini", "Today", "Hari ini", "Hoy", "今天", "今日")
    fun choose(l: String) = pick(l, "Kota untuk widget", "City for this widget", "Bandar untuk widget", "Ciudad del widget", "小组件城市", "ウィジェットの都市")
    fun first(l: String) = pick(l, "Kota pertama di aplikasi", "First city in the app", "Bandar pertama dalam aplikasi", "Primera ciudad de la app", "应用中的第一个城市", "アプリの最初の都市")
    fun chRain(l: String) = pick(l, "Peringatan hujan", "Rain alerts", "Amaran hujan", "Avisos de lluvia", "降雨提醒", "雨のお知らせ")
    fun chMorning(l: String) = pick(l, "Ringkasan pagi", "Morning summary", "Ringkasan pagi", "Resumen matutino", "早间天气", "朝のまとめ")
    fun rainAt(l: String, t: String) = pick(
        l, "Hujan diperkirakan mulai sekitar $t", "Rain expected around $t", "Hujan dijangka sekitar $t",
        "Se espera lluvia hacia las $t", "预计${t}左右开始下雨", "${t}頃から雨の予想"
    )
    fun chance(l: String, n: Int) = pick(
        l, "Peluang hujan $n%", "$n% chance of rain", "Kebarangkalian hujan $n%", "Prob. de lluvia $n%", "降水概率$n%", "降水確率$n%"
    )
}
