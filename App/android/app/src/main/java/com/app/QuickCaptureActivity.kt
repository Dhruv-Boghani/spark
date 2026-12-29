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
    private var isDark = false

    private lateinit var popupCard: View
    private lateinit var popupTitle: TextView
    private lateinit var tabsContainer: LinearLayout
    private lateinit var inputField: EditText
    private lateinit var cancelButton: TextView
    private lateinit var saveButton: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_quick_capture)

        isDark = WidgetStorage.isDarkTheme(this)
        tabs = WidgetStorage.loadTabsConfig(this)
        val requested = intent.getStringExtra(EXTRA_CATEGORY)
        activeCategory = tabs.firstOrNull { it.id == requested }?.id ?: tabs.first().id

        popupCard = findViewById(R.id.popup_card)
        popupTitle = findViewById(R.id.popup_title)
        tabsContainer = findViewById(R.id.tabs_container)
        inputField = findViewById(R.id.et_capture_input)
        cancelButton = findViewById(R.id.btn_cancel)
        saveButton = findViewById(R.id.btn_save)

        applyCardTheme()

        val backdrop = findViewById<View>(R.id.popup_backdrop)
        backdrop.setOnClickListener { finish() }
        ViewCompat.setOnApplyWindowInsetsListener(backdrop) { view, insets ->
            val imeBottom = insets.getInsets(WindowInsetsCompat.Type.ime()).bottom
            val sysTop = insets.getInsets(WindowInsetsCompat.Type.systemBars()).top
            val horizontal = (20 * resources.displayMetrics.density).toInt()
            view.setPadding(horizontal, sysTop + horizontal, horizontal, imeBottom + horizontal)
            insets
        }
        cancelButton.setOnClickListener { finish() }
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

    private fun applyCardTheme() {
        val density = resources.displayMetrics.density
        val surfaceColor = Color.parseColor(if (isDark) "#1E293B" else "#FFFFFF")
        val borderColor = Color.parseColor(if (isDark) "#334155" else "#E5E7EB")
        val inputBgColor = Color.parseColor(if (isDark) "#283548" else "#F8F9FB")
        val titleColor = Color.parseColor(if (isDark) "#F8FAFC" else "#111827")
        val hintColor = Color.parseColor(if (isDark) "#64748B" else "#9CA3AF")
        val cancelColor = Color.parseColor(if (isDark) "#CBD5E1" else "#6B7280")

        popupCard.background = GradientDrawable().apply {
            shape = GradientDrawable.RECTANGLE
            cornerRadius = 16 * density
            setColor(surfaceColor)
            setStroke((1 * density).toInt(), borderColor)
        }
        popupTitle.setTextColor(titleColor)
        cancelButton.setTextColor(cancelColor)

        inputField.background = GradientDrawable().apply {
            shape = GradientDrawable.RECTANGLE
            cornerRadius = 10 * density
            setColor(inputBgColor)
            setStroke((1 * density).toInt(), borderColor)
        }
        inputField.setTextColor(titleColor)
        inputField.setHintTextColor(hintColor)
    }

    private fun renderTabs() {
        tabsContainer.removeAllViews()
        val density = resources.displayMetrics.density
        val padH = (14 * density).toInt()
        val heightPx = (36 * density).toInt()
        val marginEnd = (8 * density).toInt()

        val inactiveBg = Color.parseColor(if (isDark) "#283548" else "#F1F3F7")
        val inactiveText = Color.parseColor(if (isDark) "#CBD5E1" else "#4B5563")

        tabs.forEach { tab ->
            val isSelected = tab.id == activeCategory
            val accent = parseColorSafe(tab.color)

            val pill = TextView(this).apply {
                text = tab.label
                textSize = 13f
                typeface = Typeface.DEFAULT_BOLD
                gravity = Gravity.CENTER
                setPadding(padH, 0, padH, 0)
                setTextColor(if (isSelected) accent else inactiveText)
                background = createPillDrawable(
                    if (isSelected) softTint(accent) else inactiveBg,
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
        Color.parseColor("#3B82F6")
    }

    private fun softTint(color: Int): Int =
        Color.argb(
            if (isDark) 48 else 28,
            Color.red(color),
            Color.green(color),
            Color.blue(color),
        )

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
