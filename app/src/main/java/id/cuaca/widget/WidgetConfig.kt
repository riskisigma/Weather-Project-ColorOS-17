package id.cuaca.widget

import android.app.Activity
import android.appwidget.AppWidgetManager
import android.content.Intent
import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.util.TypedValue
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView

/** Memilih kota untuk satu widget. Dibuka saat widget dipasang, diedit, atau nama kotanya diketuk. */
@Suppress("DEPRECATION")
class WidgetConfig : Activity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val id = intent.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, 0)
        val result = Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id)
        setResult(RESULT_CANCELED, result)
        if (id == 0) { finish(); return }
        val lg = Store.lang(this)
        val cities = Store.cities(this)
        val sp = Store.prefs(this)
        val cur = sp.getString("w_$id", "") ?: ""
        val face = WidgetArt.face(this, 500)
        val d = resources.displayMetrics.density
        fun dp(v: Int) = (v * d).toInt()

        window.statusBarColor = Color.BLACK
        window.navigationBarColor = Color.BLACK
        val root = LinearLayout(this)
        root.orientation = LinearLayout.VERTICAL
        root.setBackgroundColor(Color.BLACK)
        root.fitsSystemWindows = true
        root.setPadding(dp(16), dp(20), dp(16), dp(16))

        val title = TextView(this)
        title.text = Txt.choose(lg)
        title.typeface = face
        title.setTextColor(Color.WHITE)
        title.setTextSize(TypedValue.COMPLEX_UNIT_SP, 20f)
        title.setPadding(dp(8), dp(8), dp(8), dp(18))
        root.addView(title)

        val list = LinearLayout(this)
        list.orientation = LinearLayout.VERTICAL
        val bg = GradientDrawable()
        bg.setColor(0xFF1B1B1D.toInt())
        bg.cornerRadius = 26 * d
        list.background = bg

        val rows = ArrayList<Pair<String, String>>()
        rows.add(Pair("", Txt.first(lg)))
        for (c in cities) rows.add(Pair(c.key, if (c.key == "loc" && c.name != Txt.myLoc(lg)) "${c.name} (${Txt.myLoc(lg)})" else c.name))
        val chosen = if (rows.any { it.first == cur }) cur else ""
        for ((key, name) in rows) {
            val t = TextView(this)
            t.text = name
            t.typeface = face
            t.gravity = Gravity.CENTER_VERTICAL
            t.setTextColor(if (key == chosen) 0xFF3D8BFF.toInt() else Color.WHITE)
            t.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16f)
            t.minHeight = dp(56)
            t.setPadding(dp(18), dp(8), dp(18), dp(8))
            t.isSelected = key == chosen
            t.setOnClickListener {
                sp.edit().putString("w_$id", key).apply()
                setResult(RESULT_OK, result)
                val m = AppWidgetManager.getInstance(this)
                val info = m.getAppWidgetInfo(id)
                if (info != null) {
                    sendBroadcast(
                        Intent(AppWidgetManager.ACTION_APPWIDGET_UPDATE).setComponent(info.provider)
                            .putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, intArrayOf(id))
                    )
                }
                finish()
            }
            list.addView(t, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT))
        }
        val scroll = ScrollView(this)
        scroll.overScrollMode = View.OVER_SCROLL_NEVER
        scroll.addView(list)
        root.addView(scroll)
        setContentView(root)
    }
}
