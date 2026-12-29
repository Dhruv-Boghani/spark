package com.app

import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.content.Intent
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class WidgetSyncModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "WidgetSync"

    @ReactMethod
    fun consumePendingEntries(promise: Promise) {
        try {
            val raw = WidgetStorage.consumePendingEntries(reactApplicationContext)
            promise.resolve(raw)
        } catch (e: Exception) {
            promise.reject("WIDGET_SYNC_ERROR", e)
        }
    }

    @ReactMethod
    fun syncTabs(tabsJson: String) {
        WidgetStorage.saveTabsConfig(reactApplicationContext, tabsJson)
        notifyWidgets()
    }

    @ReactMethod
    fun syncTheme(themeMode: String) {
        WidgetStorage.saveThemePreference(reactApplicationContext, themeMode)
        notifyWidgets()
    }

    private fun notifyWidgets() {
        val manager = AppWidgetManager.getInstance(reactApplicationContext)
        val component = ComponentName(reactApplicationContext, SparkWidgetProvider::class.java)
        val ids = manager.getAppWidgetIds(component)
        if (ids.isNotEmpty()) {
            val intent = Intent(reactApplicationContext, SparkWidgetProvider::class.java).apply {
                action = AppWidgetManager.ACTION_APPWIDGET_UPDATE
                putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, ids)
            }
            reactApplicationContext.sendBroadcast(intent)
        }
    }
}
