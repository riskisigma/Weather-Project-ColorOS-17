package id.cuaca.widget

import android.Manifest
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.job.JobInfo
import android.app.job.JobParameters
import android.app.job.JobScheduler
import android.app.job.JobService
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.util.Log
import java.util.Calendar

/** Pemeriksaan berkala di latar belakang untuk peringatan hujan dan ringkasan pagi. Hanya aktif kalau dinyalakan di Pengaturan. */
class WeatherJob : JobService() {

    override fun onStartJob(params: JobParameters): Boolean {
        Thread {
            try { check(applicationContext) } catch (e: Exception) { }
            jobFinished(params, false)
        }.start()
        return true
    }

    override fun onStopJob(params: JobParameters): Boolean = true

    companion object {
        private const val ID = 41

        /** Nyalakan atau matikan jadwal sesuai pengaturan. Jadwal yang sudah ada tidak diulang dari awal. */
        fun sync(ctx: Context) {
            // gagal menjadwalkan tidak boleh ikut menutup aplikasi
            try { plan(ctx) } catch (e: RuntimeException) { Log.w("Weather", "Jadwal notifikasi gagal", e) }
        }

        private fun plan(ctx: Context) {
            val s = Store.settings(ctx)
            val js = ctx.getSystemService(JobScheduler::class.java)
            if (!s.optBoolean("nrain", false) && !s.optBoolean("nmorn", false)) { js.cancel(ID); return }
            if (js.getPendingJob(ID) != null) return
            js.schedule(
                JobInfo.Builder(ID, ComponentName(ctx, WeatherJob::class.java))
                    .setPeriodic(45 * 60 * 1000L)
                    .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                    .setPersisted(true)
                    .build()
            )
        }

        /** Jam mulai hujan dalam 3 jam ke depan, atau null kalau sekarang sudah hujan atau tidak ada. */
        fun rainSoon(w: Wx): Hour? {
            if (Txt.wet(w.code)) return null
            return w.hours.drop(1).take(3).firstOrNull { Txt.wet(it.code) && it.pop >= 50 }
        }

        fun clock(ctx: Context, time: String): String {
            val h = time.substring(11, 13).toInt()
            if (Store.settings(ctx).optBoolean("h24", true)) return time.substring(11, 13) + ":00"
            return "${if (h % 12 == 0) 12 else h % 12} ${if (h < 12) "AM" else "PM"}"
        }

        private fun check(ctx: Context) {
            val s = Store.settings(ctx)
            if (Build.VERSION.SDK_INT >= 33 && ctx.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return
            if (Loc.sync(ctx)) WeatherWidget.refreshAll(ctx)
            val all = Store.cities(ctx)
            val c = all.firstOrNull { it.key == "loc" } ?: all.firstOrNull() ?: return
            val cal = Calendar.getInstance()
            val hour = cal.get(Calendar.HOUR_OF_DAY)
            val sp = Store.prefs(ctx)
            val lg = Store.lang(ctx)
            val today = "${cal.get(Calendar.YEAR)}-${cal.get(Calendar.DAY_OF_YEAR)}"
            val morning = s.optBoolean("nmorn", false) && hour in 6..8 && sp.getString("n_morn", "") != today
            // tidak mengganggu malam hari, dan paling banyak satu peringatan tiap 5 jam
            val rain = s.optBoolean("nrain", false) && hour in 6..21 && System.currentTimeMillis() - sp.getLong("n_rain", 0L) > 5 * 3600000L
            if (!morning && !rain) return
            val w = Store.load(ctx, c, true) ?: return
            if (morning && w.days.isNotEmpty()) {
                val d = w.days[0]
                show(
                    ctx, "morning", Txt.chMorning(lg), 2, c.key, "${w.city}: ${Txt.label(lg, d.code)}",
                    "${Store.temp(ctx, d.lo)}° / ${Store.temp(ctx, d.hi)}°, ${Txt.chance(lg, d.pop)}"
                )
                sp.edit().putString("n_morn", today).apply()
            }
            if (rain) {
                val h = rainSoon(w)
                if (h != null) {
                    show(ctx, "rain", Txt.chRain(lg), 1, c.key, Txt.rainAt(lg, clock(ctx, h.time)), "${w.city}, ${Txt.chance(lg, h.pop)}")
                    sp.edit().putLong("n_rain", System.currentTimeMillis()).apply()
                }
            }
        }

        private fun show(ctx: Context, ch: String, chName: String, id: Int, city: String, title: String, text: String) {
            val nm = ctx.getSystemService(NotificationManager::class.java)
            nm.createNotificationChannel(NotificationChannel(ch, chName, NotificationManager.IMPORTANCE_DEFAULT))
            val pi = PendingIntent.getActivity(
                ctx, 100 + id, Intent(ctx, MainActivity::class.java).putExtra("city", city),
                PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
            )
            nm.notify(
                id,
                Notification.Builder(ctx, ch).setSmallIcon(R.drawable.ic_notif).setContentTitle(title).setContentText(text)
                    .setContentIntent(pi).setAutoCancel(true).build()
            )
        }
    }
}
