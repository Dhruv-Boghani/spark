package com.app

import android.content.Context
import android.content.res.Configuration
import org.json.JSONArray
import org.json.JSONObject
import java.util.UUID

data class WidgetTab(
    val id: String,
    val label: String,
    val color: String,
)

object WidgetStorage {
    private const val PREFS_NAME = "spark_widget_prefs"
    private const val KEY_PENDING_ENTRIES = "pending_entries"
    private const val KEY_TABS_CONFIG = "tabs_config"
    private const val KEY_THEME_MODE = "theme_mode"

    private val DEFAULT_TABS = listOf(
        WidgetTab("task", "Tasks", "#3B82F6"),
        WidgetTab("idea", "Ideas", "#8B5CF6"),
        WidgetTab("curiosity", "Curiosity", "#10B981"),
    )

    fun saveThemePreference(context: Context, themeMode: String) {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        prefs.edit().putString(KEY_THEME_MODE, themeMode).apply()
    }

    fun isDarkTheme(context: Context): Boolean {
        val nightFlags =
            context.resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK
        return nightFlags == Configuration.UI_MODE_NIGHT_YES
    }

    fun saveTabsConfig(context: Context, tabsJson: String) {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        prefs.edit().putString(KEY_TABS_CONFIG, tabsJson).apply()
    }

    fun loadTabsConfig(context: Context): List<WidgetTab> {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val raw = prefs.getString(KEY_TABS_CONFIG, null) ?: return DEFAULT_TABS
        return try {
            val array = JSONArray(raw)
            val result = mutableListOf<WidgetTab>()
            for (i in 0 until array.length()) {
                val obj = array.getJSONObject(i)
                val id = obj.optString("id", "")
                val label = obj.optString("label", "")
                val color = obj.optString("color", "#3B82F6")
                if (id.isNotEmpty() && label.isNotEmpty()) {
                    result.add(WidgetTab(id, label, color))
                }
            }
            if (result.isNotEmpty()) result else DEFAULT_TABS
        } catch (_: Exception) {
            DEFAULT_TABS
        }
    }

    fun appendPendingEntry(context: Context, category: String, title: String) {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val existingRaw = prefs.getString(KEY_PENDING_ENTRIES, "[]") ?: "[]"
        val array = try {
            JSONArray(existingRaw)
        } catch (_: Exception) {
            JSONArray()
        }

        val now = System.currentTimeMillis()
        val entry = JSONObject().apply {
            put("id", "$now-${UUID.randomUUID().toString().take(6)}")
            put("category", category)
            put("title", title)
            put("isCompleted", false)
            put("createdAt", now)
            put("updatedAt", now)
        }
        array.put(entry)

        prefs.edit().putString(KEY_PENDING_ENTRIES, array.toString()).apply()
    }

    fun consumePendingEntries(context: Context): String {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val raw = prefs.getString(KEY_PENDING_ENTRIES, "[]") ?: "[]"
        if (raw != "[]") {
            prefs.edit().remove(KEY_PENDING_ENTRIES).apply()
        }
        return raw
    }
}
