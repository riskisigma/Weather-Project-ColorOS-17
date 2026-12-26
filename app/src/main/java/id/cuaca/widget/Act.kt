package id.cuaca.widget

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject
import java.time.Instant
import java.time.ZoneOffset

/** Jam terbaik untuk tiap kegiatan. Aturannya sama dengan kartu Aktivitas di aplikasi (aktif.js). */
object Act {
    val KEYS = listOf("run", "dry", "wash", "ride", "air")

    class H(
        val time: String, val h: Int, val a: Double, val p: Double, val uv: Double, val rh: Double, val w: Double,
        val cl: Double, val vis: Double, val day: Boolean, val q: Double?, val wet: Boolean
    )

    /** [why] terisi kalau tidak ada jam yang cocok. */
    class Best(val key: String, val why: String, val from: Int, val to: Int, val now: Boolean, val tomorrow: Boolean)

    private fun n(a: JSONArray?, i: Int, d: Double) = if (a == null || i < 0 || i >= a.length() || a.isNull(i)) d else a.getDouble(i)

    fun hours(body: String): List<H> {
        val j = JSONObject(body)
        val h = j.getJSONObject("hourly")
        val t = h.getJSONArray("time")
        val local = if (j.has("utc_offset_seconds")) Instant.ofEpochMilli(System.currentTimeMillis() + j.getLong("utc_offset_seconds") * 1000).atOffset(ZoneOffset.UTC).toLocalDateTime().toString().take(13)
        else j.getJSONObject("current").getString("time").take(13)
        val aq = j.optJSONObject("aqh")
        val at = HashMap<String, Int>()
        aq?.optJSONArray("time")?.let { a -> for (i in 0 until a.length()) at[a.getString(i)] = i }
        val out = ArrayList<H>()
        for (i in 0 until t.length()) {
            val tt = t.getString(i)
            if (tt.take(13) < local) continue
            if (out.size >= 30) break
            val code = n(h.optJSONArray("weather_code"), i, 0.0).toInt()
            val p = n(h.optJSONArray("precipitation_probability"), i, 0.0)
            val q = at[tt]?.let { k -> n(aq?.optJSONArray("us_aqi"), k, -1.0) }?.takeIf { it >= 0 }
            out.add(
                H(
                    tt, tt.substring(11, 13).toInt(), n(h.optJSONArray("apparent_temperature"), i, n(h.optJSONArray("temperature_2m"), i, 25.0)), p,
                    n(h.optJSONArray("uv_index"), i, 0.0), n(h.optJSONArray("relative_humidity_2m"), i, 60.0), n(h.optJSONArray("wind_speed_10m"), i, 5.0),
                    n(h.optJSONArray("cloud_cover"), i, 50.0), n(h.optJSONArray("visibility"), i, 10000.0), n(h.optJSONArray("is_day"), i, 1.0) == 1.0, q,
                    code in 51..99 || p >= 50 || n(h.optJSONArray("precipitation"), i, 0.0) >= 0.2
                )
            )
        }
        return out
    }

    private fun no(k: String, l: List<H>, i: Int): String {
        val h = l[i]
        val aq = h.q ?: 0.0
        return when (k) {
            "run" -> if (h.wet || h.p >= 40) "rain" else if (h.h < 5 || h.h > 20) "dark" else if (h.a > 32) "hot" else if (h.a < 2) "cold" else if (h.uv >= 6) "uv" else if (aq > 100) "aqi" else ""
            "dry" -> if (h.wet || h.p >= 35) "rain" else if (!h.day) "dark" else if (h.rh > 82) "hum" else if (h.a < 8) "cold" else ""
            "wash" -> if (h.wet || l.subList(i, Math.min(l.size, i + 6)).any { it.wet }) "rain" else if (h.h < 6 || h.h > 18) "dark" else ""
            "ride" -> if (h.wet || h.p >= 40) "rain" else if (h.h < 5 || h.h > 21) "dark" else if (h.w >= 40) "wind" else if (h.vis < 1500) "fog" else if (h.a < 3) "cold" else ""
            else -> if (h.wet) "rain" else if (aq > 100) "aqi" else if (h.w >= 35) "wind" else if (h.a > 33) "hot" else if (h.a < 13) "cold" else ""
        }
    }

    private fun score(k: String, l: List<H>, i: Int): Double {
        val h = l[i]
        val aq = h.q ?: 50.0
        return when (k) {
            "run" -> -Math.abs(h.a - 19) / 14 - h.uv / 9 - h.p / 90 - aq / 260
            "dry" -> h.uv / 9 + (1 - h.rh / 100) + Math.min(h.w, 25.0) / 60 - h.p / 80 - h.cl / 300
            "wash" -> -l.subList(i, Math.min(l.size, i + 6)).maxOf { it.p } / 60 - h.uv / 11 - h.a / 90
            "ride" -> -h.p / 70 - Math.abs(h.a - 23) / 22 - h.w / 70 - h.uv / 16
            else -> -Math.abs(h.a - 23) / 12 - aq / 160 - h.rh / 400
        }
    }

    fun best(k: String, l: List<H>): Best {
        val n = Math.min(24, l.size)
        val min = if (k == "dry") 2 else 1
        val max = when (k) { "run" -> 2; "dry" -> 5; "wash" -> 3; else -> 4 }
        val no = List(n) { no(k, l, it) }
        var bq = Double.NEGATIVE_INFINITY
        var bi = -1
        var bn = 0
        for (i in 0 until n) {
            var s = 0.0
            var j = i
            while (j < n && j - i < max && no[j].isEmpty()) {
                s += score(k, l, j)
                val c = j - i + 1
                val q = s / c + c * 0.05 - i * 0.006
                if (c >= min && q > bq) { bq = q; bi = i; bn = c }
                j++
            }
        }
        if (bi < 0) {
            val w = no.filter { it.isNotEmpty() && it != "dark" }.groupingBy { it }.eachCount().maxByOrNull { it.value }?.key ?: "rain"
            return Best(k, w, 0, 0, false, false)
        }
        return Best(k, "", l[bi].h, (l[bi + bn - 1].h + 1) % 24, bi == 0, l[bi].time.take(10) != l[0].time.take(10))
    }

    /** Tulisan jamnya, misalnya "05:00–07:00", "Kini–17:00", atau alasannya kalau tidak cocok. */
    fun label(ctx: Context, b: Best, l: String, short: Boolean = false): String {
        if (b.why.isNotEmpty()) return Txt.why(l, b.why)
        val h24 = Store.settings(ctx).optBoolean("h24", true)
        fun c(h: Int) = if (h24) "%02d:00".format(java.util.Locale.US, h) else "${if (h % 12 == 0) 12 else h % 12} ${if (h < 12) "AM" else "PM"}"
        if (short && b.tomorrow) return Txt.tomorrow(l) + " " + c(b.from)
        return (if (b.tomorrow) Txt.tomorrow(l) + " " else "") + (if (b.now) Txt.now(l) else c(b.from)) + "–" + c(b.to)
    }
}
