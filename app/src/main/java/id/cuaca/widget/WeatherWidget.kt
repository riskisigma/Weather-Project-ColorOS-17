package id.cuaca.widget

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.res.Configuration
import android.os.Build
import android.os.Bundle
import android.view.View
import android.widget.RemoteViews

/**
 * Widget cuaca. Susunannya mengikuti ukuran sebenarnya di layar, bukan jenis widget yang dipasang.
 * Lapisan dari bawah: langit, efek seni (cahaya/petir), awan, hujan/salju, lalu teks.
 * Animasinya sekali jalan sekitar 5 detik, lalu berhenti.
 */
open class WeatherWidget : AppWidgetProvider() {

    /** true = widget Aktivitas. */
    protected open val acts = false

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == NEXT) {
            // tombol panah: kota berikutnya untuk widget ini saja
            val id = intent.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, 0)
            val all = Store.cities(context)
            if (id == 0 || all.isEmpty()) return
            val i = all.indexOfFirst { it.key == Store.cityFor(context, id)?.key }
            Store.prefs(context).edit().putString("w_$id", all[(i + 1) % all.size].key).apply()
            onUpdate(context, AppWidgetManager.getInstance(context), intArrayOf(id))
            return
        }
        super.onReceive(context, intent)
    }

    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        val pending = goAsync()
        Thread {
            try {
                val moved = Loc.sync(context)
                for (id in ids) {
                    val c = Store.cityFor(context, id)
                    val w = if (c == null) null else Store.load(context, c)
                    try {
                        // tidak ada yang berubah: tidak usah digambar dan dikirim ulang
                        val list = if (acts) plan(context, c) else emptyList()
                        val sig = sign(context, manager, id, c, w, list)
                        if (SIG[id] == sig) continue
                        manager.updateAppWidget(id, build(context, manager, id, c, w, if (acts) list else null))
                        SIG[id] = sig
                    } catch (e: Exception) { }
                }
                // widget lain ikut pindah ke tempat baru
                if (moved) refreshAll(context)
            } finally {
                pending.finish()
            }
        }.start()
    }

    override fun onAppWidgetOptionsChanged(context: Context, manager: AppWidgetManager, id: Int, newOptions: Bundle) {
        onUpdate(context, manager, intArrayOf(id))
    }

    override fun onDeleted(context: Context, ids: IntArray) {
        val e = Store.prefs(context).edit()
        for (id in ids) { e.remove("w_$id"); SIG.remove(id) }
        e.apply()
    }

    companion object {
        const val NEXT = "id.cuaca.widget.NEXT"
        private val CLASSES = listOf(WeatherWidget::class.java, WeatherWidgetSmall::class.java, WeatherWidgetLarge::class.java, ActivityWidget::class.java)
        private val SIG = java.util.concurrent.ConcurrentHashMap<Int, String>()

        private fun plan(ctx: Context, c: City?): List<Act.Best> {
            val h = try { Act.hours(Store.body(ctx, c ?: return emptyList()) ?: return emptyList()) } catch (e: Exception) { return emptyList() }
            return if (h.isEmpty()) emptyList() else Act.KEYS.map { Act.best(it, h) }
        }

        private fun sign(ctx: Context, m: AppWidgetManager, id: Int, c: City?, w: Wx?, a: List<Act.Best>): String {
            val o = m.getAppWidgetOptions(id)
            val size = listOf(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT).joinToString { o.getInt(it, 0).toString() }
            val s = Store.settings(ctx)
            return listOf(
                c, w?.copy(time = "")?.hashCode(), a.joinToString { "${it.why}${it.from}${it.to}${it.now}${it.tomorrow}" }, size, Store.lang(ctx), s.optString("unit"), s.optString("glow"), s.optString("h24"),
                Store.cities(ctx).size > 1, ctx.resources.configuration.orientation, ctx.resources.displayMetrics.density
            ).joinToString("|")
        }

        fun refreshAll(ctx: Context) {
            val m = AppWidgetManager.getInstance(ctx)
            for (cls in CLASSES) {
                val ids = m.getAppWidgetIds(ComponentName(ctx, cls))
                if (ids.isNotEmpty()) {
                    ctx.sendBroadcast(
                        Intent(ctx, cls).setAction(AppWidgetManager.ACTION_APPWIDGET_UPDATE)
                            .putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, ids)
                    )
                }
            }
        }

        /** [acts] terisi = widget Aktivitas. */
        fun build(ctx: Context, m: AppWidgetManager, id: Int, city: City?, w: Wx?, acts: List<Act.Best>? = null): RemoteViews {
            val dm = ctx.resources.displayMetrics
            val o = m.getAppWidgetOptions(id)
            val land = ctx.resources.configuration.orientation == Configuration.ORIENTATION_LANDSCAPE
            // potret: lebar minimum x tinggi maksimum; lanskap sebaliknya
            var wd = o.getInt(if (land) AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH else AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0)
            var hd = o.getInt(if (land) AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT else AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 0)
            val info = m.getAppWidgetInfo(id)
            if (wd <= 0) wd = if (info != null) (info.minWidth / dm.density).toInt() else 250
            if (hd <= 0) hd = if (info != null) (info.minHeight / dm.density).toInt() else 110
            wd = wd.coerceIn(90, 600)
            hd = hd.coerceIn(80, 600)

            val lg = Store.lang(ctx)
            val glow = Store.settings(ctx).optBoolean("glow", true)
            val radius = if (Build.VERSION.SDK_INT >= 31)
                ctx.resources.getDimension(android.R.dimen.system_app_widget_background_radius) / dm.density else 24f
            val spec = WidgetArt.spec(wd.toFloat(), hd.toFloat(), radius)
            val kind = if (w == null) "part" else Txt.kind(w.code, w.day)
            val day = w == null || w.day
            val pkg = ctx.packageName

            val many = Store.cities(ctx).size > 1
            val v = RemoteViews(pkg, if (acts != null) R.layout.widget_act else if (spec.size == WidgetArt.WIDE) R.layout.widget_wide else if (spec.size == WidgetArt.LARGE) R.layout.widget_large else R.layout.widget_small)
            // teks tajam sesuai layar; langit dan awan lembut, cukup setengahnya
            val sharp = Math.min(dm.density, 1000f / Math.max(wd, hd))
            val soft = Math.min(sharp, 420f / Math.max(wd, hd) * 1.3f)
            if (acts != null) {
                v.setImageViewBitmap(R.id.bg, WidgetArt.plain(spec, soft, kind, day))
                v.setImageViewBitmap(R.id.txt, WidgetArt.acts(ctx, spec, sharp, city?.name ?: "", acts, lg, glow, many))
                click(ctx, v, id, city, w != null, many, lg, true)
                return v
            }
            v.setImageViewBitmap(R.id.bg, WidgetArt.sky(ctx, spec, soft, kind, day))
            v.setImageViewBitmap(R.id.txt, WidgetArt.text(ctx, spec, sharp, w, lg, glow, many))

            v.removeAllViews(R.id.clouds)
            val cl = RemoteViews(pkg, R.layout.fx_clouds)
            cl.setImageViewBitmap(R.id.cimg, WidgetArt.clouds(ctx, spec, soft, kind, day))
            v.addView(R.id.clouds, cl)
            v.removeAllViews(R.id.fxa)
            v.removeAllViews(R.id.fxr)
            val art = when (kind) {
                "sun", "part" -> R.layout.fx_sun
                "moon", "partn" -> R.layout.fx_stars
                "storm" -> R.layout.fx_bolt
                else -> 0
            }
            if (art != 0) v.addView(R.id.fxa, RemoteViews(pkg, art))
            val fall = when (kind) {
                "rain", "heavy", "storm" -> R.layout.fx_rain
                "snow" -> R.layout.fx_snow
                else -> 0
            }
            if (fall != 0) {
                v.addView(R.id.fxr, RemoteViews(pkg, fall))
                if (spec.size == WidgetArt.WIDE) v.addView(R.id.fxr, RemoteViews(pkg, fall))
            }

            v.setContentDescription(
                R.id.root,
                if (w == null) Txt.open(lg) else "${w.city}, ${Store.temp(ctx, w.temp)}°, ${Txt.label(lg, w.code)}"
            )
            click(ctx, v, id, city, w != null, many, lg, false)
            return v
        }

        private fun click(ctx: Context, v: RemoteViews, id: Int, city: City?, ready: Boolean, many: Boolean, lg: String, acts: Boolean) {
            val fl = PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
            val app = Intent(ctx, MainActivity::class.java).putExtra("city", city?.key ?: "").putExtra("act", acts)
            v.setOnClickPendingIntent(R.id.root, PendingIntent.getActivity(ctx, id, app, fl))
            // panah di kanan atas: pindah ke kota berikutnya
            v.setViewVisibility(R.id.next, if (many) View.VISIBLE else View.GONE)
            if (many) {
                val nx = Intent(ctx, if (acts) ActivityWidget::class.java else WeatherWidget::class.java).setAction(NEXT).putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id)
                v.setOnClickPendingIntent(R.id.next, PendingIntent.getBroadcast(ctx, id, nx, fl))
                v.setContentDescription(R.id.next, Txt.next(lg))
            }
            // ketuk nama kota untuk mengganti kota widget ini
            val cfg = Intent(ctx, WidgetConfig::class.java).putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id)
            if (ready) v.setOnClickPendingIntent(R.id.pick, PendingIntent.getActivity(ctx, id, cfg, fl))
        }
    }
}

/** Widget 2x2. */
class WeatherWidgetSmall : WeatherWidget()

/** Widget jam terbaik untuk lari, jemur baju, cuci motor, motoran, dan buka jendela. */
class ActivityWidget : WeatherWidget() {
    override val acts = true
}

/** Widget 4x4 dengan prakiraan per jam dan harian. */
class WeatherWidgetLarge : WeatherWidget()
