package com.app

import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.view.Gravity
import android.view.View
import android.view.WindowManager
import android.view.inputmethod.EditorInfo
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

class QuickCaptureActivity : AppCompatActivity() {

    companion object {
        const val EXTRA_CATEGORY = "extra_category"
    }

    private var tabs: List<WidgetTab> = emptyList()
    private var activeCategory = "task"

    private lateinit var tabsContainer: LinearLayout
    private lateinit var inputField: EditText
    private lateinit var saveButton: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_quick_capture)

        tabs = WidgetStorage.loadTabsConfig(this)
        val requested = intent.getStringExtra(EXTRA_CATEGORY)
        activeCategory = tabs.firstOrNull { it.id == requested }?.id ?: tabs.first().id

        tabsContainer = findViewById(R.id.tabs_container)
        inputField = findViewById(R.id.et_capture_input)
        saveButton = findViewById(R.id.btn_save)

        val backdrop = findViewById<View>(R.id.popup_backdrop)
        backdrop.setOnClickListener { finish() }
        ViewCompat.setOnApplyWindowInsetsListener(backdrop) { view, insets ->
            val imeBottom = insets.getInsets(WindowInsetsCompat.Type.ime()).bottom
            val sysTop = insets.getInsets(WindowInsetsCompat.Type.systemBars()).top
            val horizontal = (20 * resources.displayMetrics.density).toInt()
            view.setPadding(horizontal, sysTop + horizontal, horizontal, imeBottom + horizontal)
            insets
        }
        findViewById<View>(R.id.btn_cancel).setOnClickListener { finish() }
        saveButton.setOnClickListener { handleSave() }

        inputField.setOnEditorActionListener { _, actionId, _ ->
            if (actionId == EditorInfo.IME_ACTION_DONE) {
                handleSave()
                true
            } else {
                false
            }
        }

        renderTabs()
        inputField.requestFocus()
        window.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE)
    }

    private fun renderTabs() {
        tabsContainer.removeAllViews()
        val density = resources.displayMetrics.density
        val padH = (14 * density).toInt()
        val heightPx = (36 * density).toInt()
        val marginEnd = (8 * density).toInt()

        tabs.forEach { tab ->
            val isSelected = tab.id == activeCategory
            val accent = parseColorSafe(tab.color)

            val pill = TextView(this).apply {
                text = tab.label
                textSize = 13f
                typeface = Typeface.DEFAULT_BOLD
                gravity = Gravity.CENTER
                setPadding(padH, 0, padH, 0)
                setTextColor(if (isSelected) accent else Color.parseColor("#4B5563"))
                background = createPillDrawable(
                    if (isSelected) softTint(accent) else Color.parseColor("#F1F3F7"),
                    10 * density,
                )
                layoutParams = LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.WRAP_CONTENT,
                    heightPx,
                ).apply {
                    setMargins(0, 0, marginEnd, 0)
                }
                setOnClickListener {
                    activeCategory = tab.id
                    renderTabs()
                }
            }
            tabsContainer.addView(pill)
        }

        val currentTab = tabs.firstOrNull { it.id == activeCategory } ?: tabs.first()
        val currentAccent = parseColorSafe(currentTab.color)
        inputField.hint = "Add to ${currentTab.label}..."
        saveButton.setTextColor(currentAccent)
        saveButton.background = createPillDrawable(softTint(currentAccent), 12 * density)
    }

    private fun createPillDrawable(fillColor: Int, radiusPx: Float): GradientDrawable =
        GradientDrawable().apply {
            shape = GradientDrawable.RECTANGLE
            cornerRadius = radiusPx
            setColor(fillColor)
        }

    private fun parseColorSafe(hex: String): Int = try {
        Color.parseColor(hex)
    } catch (_: Exception) {
        Color.parseColor("#2563EB")
    }

    private fun softTint(color: Int): Int =
        Color.argb(28, Color.red(color), Color.green(color), Color.blue(color))

    private fun handleSave() {
        val text = inputField.text.toString().trim()
        if (text.isEmpty()) {
            finish()
            return
        }

        WidgetStorage.appendPendingEntry(this, activeCategory, text)
        val label = tabs.firstOrNull { it.id == activeCategory }?.label ?: "Spark"
        Toast.makeText(this, "Saved to $label", Toast.LENGTH_SHORT).show()
        finish()
    }
}
