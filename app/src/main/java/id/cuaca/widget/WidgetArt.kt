package id.cuaca.widget

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.BlurMaskFilter
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.RadialGradient
import android.graphics.RectF
import android.graphics.Shader
import android.graphics.Typeface
import java.time.LocalDate
import java.time.format.TextStyle
import java.util.Locale
import java.util.Random

/** Menggambar lapisan widget ke Bitmap: langit, awan, dan teks. Semua ukuran dalam dp, skala diatur lewat Canvas. */
object WidgetArt {

    private fun paint() = Paint(Paint.ANTI_ALIAS_FLAG)

    private fun grad(k: String, day: Boolean): IntArray = when {
        k == "storm" -> intArrayOf(Color.parseColor("#232B3E"), Color.parseColor("#4A5670"))
        k == "heavy" -> intArrayOf(Color.parseColor("#2C3A50"), Color.parseColor("#5A6C84"))
        k == "rain" -> intArrayOf(Color.parseColor("#3C4D67"), Color.parseColor("#6F829A"))
        k == "snow" -> intArrayOf(Color.parseColor("#6A7F9B"), Color.parseColor("#A3B3C6"))
        k == "fog" -> intArrayOf(Color.parseColor("#71808F"), Color.parseColor("#9AA6B1"))
        k == "cloud" -> if (day) intArrayOf(Color.parseColor("#5C7190"), Color.parseColor("#9AAABE"))
        else intArrayOf(Color.parseColor("#262F44"), Color.parseColor("#4B566C"))
        k == "part" -> intArrayOf(Color.parseColor("#3A78C4"), Color.parseColor("#8EBFE8"))
        k == "partn" -> intArrayOf(Color.parseColor("#121C42"), Color.parseColor("#3A4B7E"))
        !day -> intArrayOf(Color.parseColor("#0D1736"), Color.parseColor("#2A3C6E"))
        else -> intArrayOf(Color.parseColor("#2F7FD8"), Color.parseColor("#7EC0F0"))
    }

    private fun glow(c: Canvas, cx: Float, cy: Float, r: Float, col: Int, a: Float) {
        val p = paint()
        val clear = col and 0x00FFFFFF
        val start = clear or ((255 * a).toInt() shl 24)
        p.shader = RadialGradient(cx, cy, r, start, clear, Shader.TileMode.CLAMP)
        c.drawCircle(cx, cy, r, p)
    }

    private val cache = HashMap<String, Bitmap?>()

    /** Gambar awan, matahari, dan bulan yang sama dengan yang dipakai aplikasi (assets/art). */
    @Synchronized
    private fun sprite(ctx: Context, name: String): Bitmap? = cache.getOrPut(name) {
        try {
            ctx.assets.open("art/$name.webp").use { BitmapFactory.decodeStream(it) }
        } catch (e: Exception) { null }
    }

    private fun image(c: Canvas, b: Bitmap?, cx: Float, cy: Float, width: Float, alpha: Float) {
        if (b == null) return
        val hh = width * b.height / b.width / 2f
        val p = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        p.alpha = (alpha * 255).toInt()
        c.drawBitmap(b, null, RectF(cx - width / 2f, cy - hh, cx + width / 2f, cy + hh), p)
    }

    /** Bulan dari foto permukaan asli, disinari sesuai fase hari ini. */
    private fun moon(ctx: Context, c: Canvas, cx: Float, cy: Float, r: Float) {
        val src = sprite(ctx, "moon") ?: return
        val jd = System.currentTimeMillis() / 86400000.0 + 2440587.5
        val ph = (((jd - 2451550.1) / 29.530588853) % 1.0 + 1.0) % 1.0
        val a = ph * 2 * Math.PI
        val sa = Math.sin(a).toFloat()
        val ca = Math.cos(a).toFloat()
        val lit = ((1 - Math.cos(a)) / 2).toFloat()
        glow(c, cx, cy, r * 2.8f, Color.parseColor("#AFC2FF"), 0.08f + 0.26f * lit)
        val n = 160
        val rad = n / 2f - 1f
        val tex = IntArray(src.width * src.height)
        src.getPixels(tex, 0, src.width, 0, 0, src.width, src.height)
        val out = IntArray(n * n)
        for (y in 0 until n) for (x in 0 until n) {
            val u = (x - n / 2f + 0.5f) / rad
            val v = (y - n / 2f + 0.5f) / rad
            val d = Math.sqrt((u * u + v * v).toDouble()).toFloat()
            val edge = ((1f - d) * rad + 0.5f).coerceIn(0f, 1f)
            if (edge <= 0f) continue
            val z = Math.sqrt(Math.max(0f, 1f - d * d).toDouble()).toFloat()
            val tx = ((u * 0.496f + 0.5f) * src.width).toInt().coerceIn(0, src.width - 1)
            val ty = ((v * 0.496f + 0.5f) * src.height).toInt().coerceIn(0, src.height - 1)
            val t = (tex[ty * src.width + tx] and 0xFF) / 255f
            val l = ((u * sa - z * ca + (t - 0.55f) * 0.1f) * 3f).coerceIn(0f, 1f)
            val g = (t * (l + 0.07f) * 262f).toInt().coerceIn(0, 255)
            out[y * n + x] = Color.argb((edge * (60 + 195 * l)).toInt(), g, (g * 0.985f).toInt(), (g * 0.94f).toInt())
        }
        image(c, Bitmap.createBitmap(out, n, n, Bitmap.Config.ARGB_8888), cx, cy, r * 2f, 1f)
    }

    private fun stars(c: Canvas, s: Spec, n: Int, seed: Long) {
        val r = Random(seed)
        val p = paint()
        for (i in 0 until n) {
            p.color = Color.WHITE
            p.alpha = 70 + r.nextInt(150)
            c.drawCircle(r.nextFloat() * s.w, r.nextFloat() * s.h * 0.7f, 0.35f + r.nextFloat() * 0.75f, p)
        }
    }

    private fun rain(c: Canvas, s: Spec, n: Int, seed: Long) {
        val r = Random(seed)
        val p = paint()
        p.color = Color.parseColor("#D6E6FF")
        p.strokeCap = Paint.Cap.ROUND
        for (i in 0 until n) {
            val x = r.nextFloat() * s.w
            val y = s.h * (0.2f + r.nextFloat() * 0.75f)
            val len = 7f + r.nextFloat() * 11f
            p.alpha = 26 + r.nextInt(60)
            p.strokeWidth = 0.7f + r.nextFloat() * 0.6f
            c.drawLine(x, y, x - len * 0.22f, y + len, p)
        }
    }

    private fun flakes(c: Canvas, s: Spec, n: Int, seed: Long) {
        val r = Random(seed)
        val p = paint()
        for (i in 0 until n) {
            p.color = Color.WHITE
            p.alpha = 90 + r.nextInt(120)
            c.drawCircle(r.nextFloat() * s.w, s.h * (0.1f + r.nextFloat() * 0.85f), 0.8f + r.nextFloat() * 1.5f, p)
        }
    }

    private fun fogBands(c: Canvas, x: Float, y: Float, w: Float, h: Float) {
        val p = paint()
        p.color = Color.WHITE
        p.maskFilter = BlurMaskFilter(h * 0.05f, BlurMaskFilter.Blur.NORMAL)
        for (i in 0 until 4) {
            p.alpha = 78 - i * 12
            val t = y + h * (0.22f + i * 0.15f)
            c.drawRoundRect(RectF(x + w * (0.05f + 0.07f * i), t, x + w * 1.05f, t + h * 0.07f), h * 0.04f, h * 0.04f, p)
        }
    }

    const val SMALL = 0
    const val WIDE = 1
    const val LARGE = 2

    /** Ukuran widget dalam dp. [ax],[ay],[side] = kotak hiasan; harus sama dengan letak fxa di layout. */
    class Spec(val w: Float, val h: Float, val r: Float, val size: Int, val ax: Float, val ay: Float, val side: Float)

    fun spec(w: Float, h: Float, r: Float): Spec {
        val size = if (w < 210f) SMALL else if (h < 230f) WIDE else LARGE
        val cw = if (size == SMALL) w else w / 2f
        val ch = if (size == LARGE) h * 0.42f else h
        val side = Math.min(cw, ch)
        val x0 = if (size == SMALL) 0f else w / 2f
        return Spec(w, h, Math.min(r, Math.min(w, h) / 2f), size, x0 + (cw - side) / 2f, (ch - side) / 2f, side)
    }

    private val faces = HashMap<Int, Typeface>()

    /** OPPO Sans dari assets dengan ketebalan [wght]. */
    @Synchronized
    fun face(ctx: Context, wght: Int): Typeface = faces.getOrPut(wght) {
        try {
            Typeface.Builder(ctx.assets, "fonts/OPPOSans3-VF.ttf").setFontVariationSettings("'wght' $wght").build() ?: Typeface.DEFAULT
        } catch (e: Exception) { Typeface.DEFAULT }
    }

    private fun layer(s: Spec, scale: Float, draw: (Canvas) -> Unit): Bitmap {
        val bmp = Bitmap.createBitmap(Math.max(1, Math.round(s.w * scale)), Math.max(1, Math.round(s.h * scale)), Bitmap.Config.ARGB_8888)
        val c = Canvas(bmp)
        c.scale(bmp.width / s.w, bmp.height / s.h)
        draw(c)
        return bmp
    }

    /** Potong sudut membulat dengan tepi halus. */
    private fun round(c: Canvas, s: Spec) {
        val o = Path()
        o.addRoundRect(RectF(0f, 0f, s.w, s.h), s.r, s.r, Path.Direction.CW)
        o.fillType = Path.FillType.INVERSE_WINDING
        val p = paint()
        p.xfermode = PorterDuffXfermode(PorterDuff.Mode.CLEAR)
        c.drawPath(o, p)
    }

    /** Lapisan paling bawah: gradasi langit, matahari atau bulan, dan bintang. */
    fun sky(ctx: Context, s: Spec, scale: Float, kind: String, day: Boolean): Bitmap = layer(s, scale) { c ->
        val g = grad(kind, day)
        val p = paint()
        p.shader = LinearGradient(0f, 0f, 0f, s.h, g[0], g[1], Shader.TileMode.CLAMP)
        c.drawRect(0f, 0f, s.w, s.h, p)
        val sx = s.ax + s.side * 0.70f
        val sy = s.ay + s.side * 0.27f
        when (kind) {
            "sun", "part" -> {
                glow(c, sx, sy, s.side * 0.75f, Color.parseColor("#FFF1C9"), 0.38f)
                image(c, sprite(ctx, "w_sun"), sx, sy, s.side * 0.72f, 1f)
            }
            "moon", "partn" -> {
                stars(c, s, if (s.size == SMALL) 20 else 44, 3)
                moon(ctx, c, sx, sy, s.side * 0.13f)
            }
        }
        round(c, s)
    }

    /** Awan dan hujan diam; lapisan ini yang bergeser pelan saat widget muncul. */
    fun clouds(ctx: Context, s: Spec, scale: Float, kind: String, day: Boolean): Bitmap = layer(s, scale) { c ->
        val u = s.side
        val small = s.size == SMALL
        val cx = s.ax + u * (if (small) 0.72f else 0.60f)
        val cy = s.ay + u * (if (small) 0.31f else 0.40f)
        val big = u * (if (small) 0.62f else 0.78f)
        fun put(n: String, dx: Float, dy: Float, k: Float, a: Float) = image(c, sprite(ctx, n), cx + u * dx, cy + u * dy, big * k, a)
        val wet = kind == "rain" || kind == "heavy" || kind == "storm"
        when {
            kind == "sun" -> put("w_cloud2", 0.10f, 0.44f, 0.62f, 0.75f)
            kind == "part" -> { put("w_cloud2", -0.62f, 0.34f, 0.5f, 0.55f); put("w_cloud", -0.02f, 0.12f, 1f, 1f) }
            kind == "partn" -> put("w_cloudg", 0f, 0.14f, 1f, 0.95f)
            kind == "cloud" -> {
                put("w_cloudg", 0.20f, -0.10f, 0.95f, 0.95f)
                put(if (day) "w_cloud" else "w_cloudg", -0.06f, 0.10f, 1f, 1f)
            }
            wet -> {
                rain(c, s, if (small) 12 else 26, 7)
                put("w_cloudd", 0.20f, -0.12f, 0.95f, 0.95f)
                put(if (kind == "rain") "w_cloudg" else "w_cloudd", -0.05f, 0.05f, 1.05f, 1f)
            }
            kind == "snow" -> { put("w_cloudg", 0.18f, -0.10f, 0.9f, 0.9f); put("w_cloudg", -0.04f, 0.06f, 1f, 1f); flakes(c, s, if (small) 14 else 30, 5) }
            kind == "fog" -> { put("w_cloudg", 0f, 0.02f, 1f, 0.8f); fogBands(c, s.ax, s.ay, s.w - s.ax, u) }
        }
        round(c, s)
    }

    private class Pen(val ctx: Context, val c: Canvas) {
        val p = Paint(Paint.ANTI_ALIAS_FLAG)

        fun fit(t: String, max: Float): String {
            if (p.measureText(t) <= max) return t
            var n = t.length
            while (n > 1 && p.measureText(t.substring(0, n) + "…") > max) n--
            return t.substring(0, n).trimEnd() + "…"
        }

        /** [al] 0 kiri, 1 tengah, 2 kanan. Mengembalikan lebar teks. */
        fun text(t: String, x: Float, y: Float, size: Float, w: Int, a: Float = 1f, al: Int = 0, max: Float = 1000f): Float {
            p.typeface = face(ctx, w)
            p.textSize = size
            p.color = Color.WHITE
            p.alpha = (a * 255).toInt()
            p.setShadowLayer(size * 0.12f + 1.2f, 0f, 0.8f, Color.argb(95, 8, 14, 30))
            val s = fit(t, max)
            val wd = p.measureText(s)
            c.drawText(s, if (al == 0) x else if (al == 1) x - wd / 2f else x - wd, y, p)
            p.clearShadowLayer()
            return wd
        }
    }

    /** Kartu tembus pandang di dalam widget, dengan garis cahaya tipis seperti di aplikasi. */
    private fun panel(c: Canvas, r: RectF, rad: Float, glow: Boolean) {
        val p = paint()
        p.color = Color.argb(46, 14, 22, 40)
        c.drawRoundRect(r, rad, rad, p)
        p.color = Color.argb(24, 255, 255, 255)
        c.drawRoundRect(r, rad, rad, p)
        if (glow) rim(c, r, rad, 0.8f, 0.55f)
    }

    private fun rim(c: Canvas, r: RectF, rad: Float, w: Float, k: Float) {
        val p = paint()
        p.style = Paint.Style.STROKE
        p.strokeWidth = w
        p.shader = LinearGradient(
            r.left, r.top, r.left + r.width() * 0.4f, r.bottom,
            intArrayOf(Color.argb((205 * k).toInt(), 255, 255, 255), Color.argb((34 * k).toInt(), 255, 255, 255), Color.argb((40 * k).toInt(), 255, 255, 255), Color.argb((150 * k).toInt(), 255, 255, 255)),
            floatArrayOf(0f, 0.35f, 0.65f, 1f), Shader.TileMode.CLAMP
        )
        val i = w / 2f
        c.drawRoundRect(RectF(r.left + i, r.top + i, r.right - i, r.bottom - i), rad - i, rad - i, p)
    }

    private fun locale(l: String) = Locale(if (l == "id") "in" else l)

    private fun hourly(ctx: Context, c: Canvas, t: Pen, w: Wx, l: String, r: RectF) {
        val n = Math.min(Math.min(6, w.hours.size), (r.width() / 46f).toInt())
        if (n < 2) return
        val cw = r.width() / n
        val h24 = Store.settings(ctx).optBoolean("h24", true)
        for (i in 0 until n) {
            val h = w.hours[i]
            val x = r.left + cw * (i + 0.5f)
            val hh = h.time.substring(11, 13).toInt()
            val lab = if (i == 0) Txt.now(l) else if (h24) h.time.substring(11, 13) + ":00" else "${if (hh % 12 == 0) 12 else hh % 12}${if (hh < 12) "AM" else "PM"}"
            t.text(lab, x, r.top + 16f, 10.5f, 400, 0.88f, 1, cw - 2f)
            image(c, sprite(ctx, "i_" + Txt.kind(h.code, h.day)), x, r.top + 32.5f, 25f, 1f)
            t.text("${Store.temp(ctx, h.temp)}°", x + 1.5f, r.top + 58f, 13f, 500, 1f, 1)
        }
    }

    private fun daily(ctx: Context, c: Canvas, t: Pen, w: Wx, l: String, r: RectF) {
        val n = Math.min(Math.min(5, w.days.size), (r.height() / 26f).toInt())
        if (n < 1) return
        val rh = r.height() / n
        val lo = w.days.take(n).minOf { it.lo }
        val hi = Math.max(lo + 1.0, w.days.take(n).maxOf { it.hi })
        val x0 = r.left + 14f
        val x1 = r.right - 14f
        val b0 = x0 + (x1 - x0) * 0.56f
        val b1 = x1 - 34f
        for (i in 0 until n) {
            val d = w.days[i]
            val m = r.top + rh * (i + 0.5f)
            val y = m + 4.5f
            val nm = if (i == 0) Txt.today(l) else try { LocalDate.parse(d.date).dayOfWeek.getDisplayName(TextStyle.SHORT, locale(l)) } catch (e: Exception) { "" }
            t.text(nm, x0, y, 13f, 500, 1f, 0, 62f)
            image(c, sprite(ctx, "i_" + Txt.kind(d.code, true)), x0 + 76f, m, 24f, 1f)
            if (d.pop >= 20) t.text("${d.pop}%", x0 + 92f, y, 11f, 500, 0.85f)
            t.text("${Store.temp(ctx, d.lo)}°", b0 - 6f, y, 13f, 400, 0.78f, 2)
            t.text("${Store.temp(ctx, d.hi)}°", x1, y, 13f, 500, 1f, 2)
            val p = paint()
            p.color = Color.argb(60, 0, 0, 0)
            c.drawRoundRect(RectF(b0, m - 2f, b1, m + 2f), 2f, 2f, p)
            val a = b0 + (b1 - b0) * ((d.lo - lo) / (hi - lo)).toFloat()
            val z = b0 + (b1 - b0) * ((d.hi - lo) / (hi - lo)).toFloat()
            p.color = Color.WHITE
            p.shader = LinearGradient(b0, 0f, b1, 0f, intArrayOf(Color.parseColor("#8CCBFF"), Color.parseColor("#FFE08A"), Color.parseColor("#FFAB5E")), floatArrayOf(0f, 0.55f, 1f), Shader.TileMode.CLAMP)
            c.drawRoundRect(RectF(a, m - 2f, Math.max(a + 5f, z), m + 2f), 2f, 2f, p)
        }
    }

    /** Tombol panah kecil di kanan atas untuk pindah kota. */
    private fun arrow(c: Canvas, s: Spec) {
        val x = s.w - 25f
        val y = 24f
        val p = paint()
        p.color = Color.argb(58, 10, 18, 36)
        c.drawCircle(x, y, 13f, p)
        p.color = Color.argb(36, 255, 255, 255)
        c.drawCircle(x, y, 13f, p)
        p.color = Color.WHITE
        p.style = Paint.Style.STROKE
        p.strokeWidth = 1.8f
        p.strokeCap = Paint.Cap.ROUND
        c.drawLine(x - 2f, y - 4.4f, x + 2.4f, y, p)
        c.drawLine(x + 2.4f, y, x - 2f, y + 4.4f, p)
    }

    /** Latar widget Aktivitas: warna langit saja. */
    fun plain(s: Spec, scale: Float, kind: String, day: Boolean): Bitmap = layer(s, scale) { c ->
        val g = grad(kind, day)
        val p = paint()
        p.shader = LinearGradient(0f, 0f, 0f, s.h, g[0], g[1], Shader.TileMode.CLAMP)
        c.drawRect(0f, 0f, s.w, s.h, p)
        p.shader = null
        p.color = Color.argb(44, 8, 14, 30)
        c.drawRect(0f, 0f, s.w, s.h, p)
        round(c, s)
    }

    /** Daftar kegiatan dan jam terbaiknya. Yang bisa dilakukan didahulukan kalau tempatnya sempit. */
    fun acts(ctx: Context, s: Spec, scale: Float, city: String, list: List<Act.Best>, l: String, glow: Boolean, many: Boolean): Bitmap = layer(s, scale) { c ->
        val t = Pen(ctx, c)
        val end = s.w - (if (many) 58f else 16f)
        if (s.w >= 210f) {
            val w = t.text(Txt.acts(l), 17f, 29f, 14.5f, 500, 1f, 0, end - 17f)
            if (end - 17f - w > 60f) t.text(city, 17f + w + 8f, 29f, 12.5f, 400, 0.78f, 0, end - 25f - w)
        } else t.text(city, 15f, 28f, 14f, 500, 1f, 0, end - 15f)
        if (list.isEmpty()) t.text(Txt.open(l), 17f, s.h / 2f + 14f, 13f, 500, 1f, 0, s.w - 34f)
        else {
            val top = 40f
            val room = s.h - top - 9f
            val n = Math.min(list.size, Math.max(1, (room / 23.5f).toInt()))
            val pick = list.sortedBy { if (it.why.isEmpty()) 0 else 1 }.take(n)
            val show = list.filter { pick.contains(it) }
            val rh = Math.min(room / n, 46f)
            val f = if (rh > 32f) 15f else 13f
            for ((i, b) in show.withIndex()) {
                val m = top + rh * (i + 0.5f)
                val y = m + f * 0.35f
                val ok = b.why.isEmpty()
                val a = if (ok) 1f else 0.62f
                image(c, sprite(ctx, "ac_" + b.key), 26f, m, f + 5f, a)
                val narrow = s.w < 210f
                val lab = Act.label(ctx, b, l, narrow)
                if (narrow) t.text(if (ok) lab else "–", s.w - 14f, y, 12f, 500, a, 2, s.w - 52f)
                else {
                    val w = t.text(lab, s.w - 17f, y, f - 0.5f, if (ok) 500 else 400, a, 2, s.w * 0.52f)
                    t.text(Txt.act(l, b.key), 43f, y, f, 500, a, 0, s.w - 17f - w - 53f)
                }
            }
        }
        if (many) arrow(c, s)
        if (glow) rim(c, RectF(0f, 0f, s.w, s.h), s.r, 1.2f, 0.8f)
        round(c, s)
    }

    /** Lapisan teratas: teks, prakiraan, dan garis tepi. */
    fun text(ctx: Context, s: Spec, scale: Float, w: Wx?, l: String, glow: Boolean, many: Boolean = false): Bitmap = layer(s, scale) { c ->
        val t = Pen(ctx, c)
        if (w == null) {
            t.text("--°", 16f, s.h / 2f + 6f, 40f, 600)
            t.text(Txt.open(l), 16f, s.h / 2f + 26f, 13f, 500, 1f, 0, s.w - 32f)
        } else {
            val tp = "${Store.temp(ctx, w.temp)}°"
            val lab = Txt.label(l, w.code)
            val hl = if (w.days.isEmpty()) "" else "${Store.temp(ctx, w.days[0].lo)}° / ${Store.temp(ctx, w.days[0].hi)}°"
            if (s.size == SMALL) {
                t.text(w.city, 15f, 27f, 14f, 500, 1f, 0, s.w - (if (many) 58f else 30f))
                val ts = Math.min(50f, s.h * 0.32f)
                t.text(tp, 14f, 31f + ts, ts, 600)
                t.text(lab, 15f, s.h - 31f, 13.5f, 500, 1f, 0, s.w - 30f)
                t.text(hl, 15f, s.h - 14f, 12f, 400, 0.88f)
            } else {
                val strip = s.h >= 146f
                t.text(w.city, 18f, 29f, 15f, 500, 1f, 0, s.w * 0.62f)
                if (strip) {
                    val tw = t.text(tp, 17f, 76f, 46f, 600)
                    t.text(lab, 17f + tw + 10f, 58f, 14f, 500, 1f, 0, s.w - tw - 45f)
                    t.text(hl, 17f + tw + 10f, 75f, 12.5f, 400, 0.88f)
                } else {
                    t.text(tp, 17f, s.h * 0.68f, Math.min(46f, s.h * 0.4f), 600)
                    t.text("$lab  $hl", 18f, s.h - 14f, 13f, 500, 1f, 0, s.w - 36f)
                }
                val g = 10f
                val pr = Math.max(12f, s.r - g)
                if (s.size == WIDE && strip) {
                    val r = RectF(g, s.h - g - 66f, s.w - g, s.h - g)
                    if (s.h >= 158f) panel(c, r, pr, glow)
                    hourly(ctx, c, t, w, l, r)
                } else if (s.size == LARGE) {
                    val top = Math.max(94f, s.h * 0.30f)
                    val r = RectF(g, top, s.w - g, top + 68f)
                    panel(c, r, pr, glow)
                    hourly(ctx, c, t, w, l, r)
                    val q = RectF(g, r.bottom + 8f, s.w - g, s.h - g)
                    panel(c, q, pr, glow)
                    daily(ctx, c, t, w, l, RectF(q.left, q.top + 5f, q.right, q.bottom - 5f))
                }
            }
        }
        if (many && w != null) arrow(c, s)
        if (glow) rim(c, RectF(0f, 0f, s.w, s.h), s.r, 1.2f, 0.8f)
        round(c, s)
    }
}
