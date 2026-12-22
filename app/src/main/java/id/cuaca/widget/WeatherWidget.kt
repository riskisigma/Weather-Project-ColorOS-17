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
import android.widget.RemoteViews

/**
 * Widget cuaca. Susunannya mengikuti ukuran sebenarnya di layar, bukan jenis widget yang dipasang.
 * Lapisan dari bawah: langit, efek seni (cahaya/petir), awan, hujan/salju, lalu teks.
 * Animasinya sekali jalan sekitar 5 detik, lalu berhenti.
 */
open class WeatherWidget : AppWidgetProvider() {

    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        val pending = goAsync()
        Thread {
            try {
                for (id in ids) {
                    val c = Store.cityFor(context, id)
                    val w = if (c == null) null else Store.load(context, c)
                    try { manager.updateAppWidget(id, build(context, manager, id, c, w)) } catch (e: Exception) { }
                }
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
        for (id in ids) e.remove("w_$id")
        e.apply()
    }

    companion object {
        private val CLASSES = listOf(WeatherWidget::class.java, WeatherWidgetSmall::class.java, WeatherWidgetLarge::class.java)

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

        fun build(ctx: Context, m: AppWidgetManager, id: Int, city: City?, w: Wx?): RemoteViews {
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

            val v = RemoteViews(pkg, if (spec.size == WidgetArt.WIDE) R.layout.widget_wide else if (spec.size == WidgetArt.LARGE) R.layout.widget_large else R.layout.widget_small)
            // teks tajam sesuai layar; langit dan awan lembut, cukup setengahnya
            val sharp = Math.min(dm.density, 1000f / Math.max(wd, hd))
            val soft = Math.min(sharp, 420f / Math.max(wd, hd) * 1.3f)
            v.setImageViewBitmap(R.id.bg, WidgetArt.sky(ctx, spec, soft, kind, day))
            v.setImageViewBitmap(R.id.txt, WidgetArt.text(ctx, spec, sharp, w, lg, glow))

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
            val fl = PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
            val app = Intent(ctx, MainActivity::class.java).putExtra("city", city?.key ?: "")
            v.setOnClickPendingIntent(R.id.root, PendingIntent.getActivity(ctx, id, app, fl))
            // ketuk nama kota untuk mengganti kota widget ini
            val cfg = Intent(ctx, WidgetConfig::class.java).putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id)
            if (w != null) v.setOnClickPendingIntent(R.id.pick, PendingIntent.getActivity(ctx, id, cfg, fl))
            return v
        }
    }
}

/** Widget 2x2. */
class WeatherWidgetSmall : WeatherWidget()

/** Widget 4x4 dengan prakiraan per jam dan harian. */
class WeatherWidgetLarge : WeatherWidget()
