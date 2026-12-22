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
import java.util.Random

/** Menggambar latar widget (gradasi langit + hiasan awan, matahari, bulan, hujan, dll) langsung ke Bitmap. */
object WidgetArt {

    private fun paint() = Paint(Paint.ANTI_ALIAS_FLAG)

    private fun grad(k: String, day: Boolean): IntArray = when {
        k == "storm" -> intArrayOf(Color.parseColor("#232B3E"), Color.parseColor("#4A5670"))
        k == "rain" -> intArrayOf(Color.parseColor("#3C4D67"), Color.parseColor("#6F829A"))
        k == "snow" -> intArrayOf(Color.parseColor("#7F93AD"), Color.parseColor("#C7D3E0"))
        k == "fog" -> intArrayOf(Color.parseColor("#8896A4"), Color.parseColor("#BAC3CB"))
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

    private fun cloud(ctx: Context, c: Canvas, name: String, cx: Float, cy: Float, sz: Float, alpha: Float) =
        image(c, sprite(ctx, name), cx, cy, sz * 1.35f, alpha)

    private fun sun(ctx: Context, c: Canvas, cx: Float, cy: Float, r: Float) =
        image(c, sprite(ctx, "w_sun"), cx, cy, r * 6.6f, 1f)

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

    private fun stars(c: Canvas, w: Int, h: Int, n: Int, seed: Long) {
        val r = Random(seed)
        val p = paint()
        for (i in 0 until n) {
            val x = r.nextFloat() * w
            val y = r.nextFloat() * h * 0.7f
            val s = 0.8f + r.nextFloat() * 2.2f
            p.color = Color.WHITE
            p.alpha = 90 + r.nextInt(150)
            c.drawCircle(x, y, s * h / 280f, p)
        }
    }

    private fun rain(c: Canvas, w: Int, h: Int, x0: Float, n: Int, seed: Long) {
        val r = Random(seed)
        val p = paint()
        p.color = Color.parseColor("#D6E6FF")
        p.strokeCap = Paint.Cap.ROUND
        val u = h / 280f
        for (i in 0 until n) {
            val x = x0 + r.nextFloat() * (w - x0)
            val y = h * 0.35f + r.nextFloat() * h * 0.62f
            val len = (14f + r.nextFloat() * 22f) * u
            p.alpha = 50 + r.nextInt(110)
            p.strokeWidth = (1.6f + r.nextFloat() * 1.6f) * u
            c.drawLine(x, y, x - len * 0.28f, y + len, p)
        }
    }

    private fun flakes(c: Canvas, w: Int, h: Int, x0: Float, n: Int, seed: Long) {
        val r = Random(seed)
        val p = paint()
        val u = h / 280f
        for (i in 0 until n) {
            p.color = Color.WHITE
            p.alpha = 120 + r.nextInt(130)
            c.drawCircle(x0 + r.nextFloat() * (w - x0), h * 0.3f + r.nextFloat() * h * 0.68f, (2f + r.nextFloat() * 4f) * u, p)
        }
    }

    /** Sambaran bercabang; [s] = panjang dari titik awal ke bawah. */
    private fun bolt(c: Canvas, cx: Float, y0: Float, s: Float) {
        glow(c, cx, y0 + s * 0.3f, s * 0.9f, Color.parseColor("#9FB4FF"), 0.5f)
        val r = Random(5)
        val main = Path()
        main.moveTo(cx, y0)
        var x = cx
        val n = 9
        for (i in 1..n) {
            val y = y0 + s * i / n
            x += (r.nextFloat() - 0.52f) * s * 0.2f
            main.lineTo(x, y)
            if (i == 4 || i == 6) {
                var bx = x
                var by = y
                val dir = if (i == 4) 1f else -1f
                for (k in 0 until 3) {
                    bx += dir * s * (0.05f + r.nextFloat() * 0.08f)
                    by += s * (0.04f + r.nextFloat() * 0.06f)
                    main.lineTo(bx, by)
                }
                main.moveTo(x, y)
            }
        }
        val p = paint()
        p.style = Paint.Style.STROKE
        p.strokeJoin = Paint.Join.ROUND
        p.strokeCap = Paint.Cap.ROUND
        p.color = Color.parseColor("#8FA6FF")
        p.alpha = 110
        p.strokeWidth = s * 0.055f
        p.maskFilter = BlurMaskFilter(s * 0.04f, BlurMaskFilter.Blur.NORMAL)
        c.drawPath(main, p)
        p.maskFilter = null
        p.color = Color.WHITE
        p.strokeWidth = s * 0.018f
        c.drawPath(main, p)
    }

    private fun fogBands(c: Canvas, w: Int, h: Int) {
        val p = paint()
        p.color = Color.WHITE
        p.maskFilter = BlurMaskFilter(h * 0.04f, BlurMaskFilter.Blur.NORMAL)
        for (i in 0 until 4) {
            p.alpha = 70 - i * 10
            val y = h * (0.25f + i * 0.17f)
            c.drawRoundRect(RectF(w * (0.25f + 0.05f * i), y, w * 1.05f, y + h * 0.07f), h * 0.04f, h * 0.04f, p)
        }
    }

    /** [w] x [h] px, [radius] = sudut membulat dalam px. */
    fun render(ctx: Context, w: Int, h: Int, kind: String, day: Boolean, radius: Float, small: Boolean): Bitmap {
        val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val c = Canvas(bmp)
        val W = w.toFloat()
        val H = h.toFloat()
        val g = grad(kind, day)
        val bgp = paint()
        bgp.shader = LinearGradient(0f, 0f, 0f, H, g[0], g[1], Shader.TileMode.CLAMP)
        c.drawRect(0f, 0f, W, H, bgp)

        val unit = if (small) W * 0.62f else H
        // posisi hiasan: widget lebar -> kanan; widget kotak -> pojok kanan atas
        val ax = if (small) W * 0.8f else W * 0.78f
        val ay = if (small) H * 0.2f else H * 0.3f
        val big = unit * 0.6f

        when (kind) {
            "sun" -> {
                sun(ctx, c, ax, ay, unit * 0.15f)
                cloud(ctx, c, "w_cloud2", W * 0.84f, H * 0.86f, big * 0.55f, 0.6f)
            }
            "part" -> {
                sun(ctx, c, ax + unit * 0.1f, ay - unit * 0.06f, unit * 0.14f)
                cloud(ctx, c, "w_cloud", ax, ay + unit * 0.16f, big, 1f)
                cloud(ctx, c, "w_cloud2", W * 0.5f, H * 0.9f, big * 0.45f, 0.5f)
            }
            "cloud" -> {
                cloud(ctx, c, "w_cloudg", ax + unit * 0.16f, ay - unit * 0.04f, big * 0.9f, 0.9f)
                cloud(ctx, c, "w_cloud", ax - unit * 0.04f, ay + unit * 0.14f, big, 1f)
            }
            "rain" -> {
                cloud(ctx, c, "w_cloudd", ax + unit * 0.14f, ay - unit * 0.04f, big * 0.9f, 0.9f)
                rain(c, W.toInt(), H.toInt(), W * 0.45f, if (small) 16 else 26, 7)
                cloud(ctx, c, "w_cloudg", ax - unit * 0.03f, ay + unit * 0.1f, big, 1f)
            }
            "storm" -> {
                cloud(ctx, c, "w_cloudd", ax + unit * 0.14f, ay - unit * 0.04f, big * 0.95f, 1f)
                rain(c, W.toInt(), H.toInt(), W * 0.45f, if (small) 10 else 16, 11)
                bolt(c, ax - unit * 0.02f, ay + unit * 0.14f, unit * 0.5f)
                cloud(ctx, c, "w_cloudd", ax - unit * 0.03f, ay + unit * 0.08f, big, 1f)
            }
            "snow" -> {
                cloud(ctx, c, "w_cloudg", ax - unit * 0.02f, ay + unit * 0.06f, big, 1f)
                flakes(c, W.toInt(), H.toInt(), W * 0.42f, if (small) 18 else 30, 5)
            }
            "fog" -> {
                cloud(ctx, c, "w_cloudg", ax, ay + unit * 0.06f, big * 0.95f, 0.75f)
                fogBands(c, w, h)
            }
            "moon" -> {
                stars(c, w, h, if (small) 18 else 30, 3)
                moon(ctx, c, ax, ay, unit * 0.17f)
            }
            "partn" -> {
                stars(c, w, h, if (small) 12 else 20, 4)
                moon(ctx, c, ax + unit * 0.06f, ay - unit * 0.04f, unit * 0.15f)
                cloud(ctx, c, "w_cloudg", ax, ay + unit * 0.18f, big, 1f)
            }
            else -> sun(ctx, c, ax, ay, unit * 0.15f)
        }

        // kilau halus di sisi atas + pinggir tipis
        val gl = paint()
        gl.shader = LinearGradient(0f, 0f, 0f, H * 0.5f, Color.argb(46, 255, 255, 255), Color.argb(0, 255, 255, 255), Shader.TileMode.CLAMP)
        c.drawRect(0f, 0f, W, H * 0.5f, gl)
        // bayangan bawah agar teks putih terbaca
        val sh = paint()
        sh.shader = LinearGradient(0f, H * 0.45f, 0f, H, Color.argb(0, 0, 0, 0), Color.argb(58, 0, 0, 0), Shader.TileMode.CLAMP)
        c.drawRect(0f, H * 0.45f, W, H, sh)

        // potong sudut membulat (tepi halus)
        val outside = Path()
        outside.addRoundRect(RectF(0f, 0f, W, H), radius, radius, Path.Direction.CW)
        outside.fillType = Path.FillType.INVERSE_WINDING
        val clear = paint()
        clear.xfermode = PorterDuffXfermode(PorterDuff.Mode.CLEAR)
        c.drawPath(outside, clear)

        val edge = paint()
        edge.style = Paint.Style.STROKE
        edge.strokeWidth = 2f
        edge.color = Color.argb(70, 255, 255, 255)
        c.drawRoundRect(RectF(1f, 1f, W - 1f, H - 1f), radius, radius, edge)
        return bmp
    }
}
