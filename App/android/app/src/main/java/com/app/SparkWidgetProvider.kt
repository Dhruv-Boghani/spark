package com.app

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.os.Bundle
import android.view.View
import android.widget.RemoteViews

class SparkWidgetProvider : AppWidgetProvider() {

    private data class SlotIds(val slot: Int, val bg: Int, val btn: Int)

    private val rowIds = listOf(R.id.row_0, R.id.row_1, R.id.row_2, R.id.row_3)

    private val slotGrid = listOf(
        listOf(
            SlotIds(R.id.slot_0_0, R.id.bg_0_0, R.id.btn_0_0),
            SlotIds(R.id.slot_0_1, R.id.bg_0_1, R.id.btn_0_1),
            SlotIds(R.id.slot_0_2, R.id.bg_0_2, R.id.btn_0_2),
        ),
        listOf(
            SlotIds(R.id.slot_1_0, R.id.bg_1_0, R.id.btn_1_0),
            SlotIds(R.id.slot_1_1, R.id.bg_1_1, R.id.btn_1_1),
            SlotIds(R.id.slot_1_2, R.id.bg_1_2, R.id.btn_1_2),
        ),
        listOf(
            SlotIds(R.id.slot_2_0, R.id.bg_2_0, R.id.btn_2_0),
            SlotIds(R.id.slot_2_1, R.id.bg_2_1, R.id.btn_2_1),
            SlotIds(R.id.slot_2_2, R.id.bg_2_2, R.id.btn_2_2),
        ),
        listOf(
            SlotIds(R.id.slot_3_0, R.id.bg_3_0, R.id.btn_3_0),
            SlotIds(R.id.slot_3_1, R.id.bg_3_1, R.id.btn_3_1),
            SlotIds(R.id.slot_3_2, R.id.bg_3_2, R.id.btn_3_2),
        ),
    )

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray,
    ) {
        for (appWidgetId in appWidgetIds) {
            val options = appWidgetManager.getAppWidgetOptions(appWidgetId)
            updateWidgetForSize(context, appWidgetManager, appWidgetId, options)
        }
    }

    override fun onAppWidgetOptionsChanged(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetId: Int,
        newOptions: Bundle,
    ) {
        super.onAppWidgetOptionsChanged(context, appWidgetManager, appWidgetId, newOptions)
        updateWidgetForSize(context, appWidgetManager, appWidgetId, newOptions)
    }

    private fun updateWidgetForSize(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetId: Int,
        options: Bundle,
    ) {
        val minWidth = options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 250)
        val minHeight = options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 100)

        val cols = when {
            minWidth >= 220 -> 3
            minWidth >= 130 -> 2
            else -> 1
        }
        val showHeader = minHeight >= 110 && minWidth >= 160
        val usableHeight = minHeight - (if (showHeader) 42 else 18)
        val maxRowsByHeight = (usableHeight / 46).coerceIn(1, 4)

        val tabs = WidgetStorage.loadTabsConfig(context)
        val isDark = WidgetStorage.isDarkTheme(context)
        val capacity = (cols * maxRowsByHeight).coerceAtLeast(1)
        val needsMore = tabs.size > capacity

        val visibleItems: List<Pair<String, WidgetTab?>> = if (needsMore) {
            val directCount = (capacity - 1).coerceAtLeast(0)
            val direct = tabs.take(directCount).map { "+ ${it.label}" to it }
            val overflowFirst = tabs[directCount]
            direct + ("More" to overflowFirst)
        } else {
            tabs.map { "+ ${it.label}" to it }
        }

        val rowsNeeded = ((visibleItems.size + cols - 1) / cols).coerceIn(1, 4)
        val views = RemoteViews(context.packageName, R.layout.widget_spark_dynamic)

        views.setInt(
            R.id.widget_bg_img,
            "setColorFilter",
            Color.parseColor(if (isDark) "#1E293B" else "#FFFFFF"),
        )
        views.setTextColor(
            R.id.widget_title,
            Color.parseColor(if (isDark) "#F8FAFC" else "#111827"),
        )
        views.setTextColor(
            R.id.widget_subtitle,
            Color.parseColor(if (isDark) "#94A3B8" else "#6B7280"),
        )

        views.setViewVisibility(R.id.widget_header, if (showHeader) View.VISIBLE else View.GONE)
        if (showHeader) {
            val openAppIntent = Intent(context, MainActivity::class.java).apply {
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
            }
            val openAppPending = PendingIntent.getActivity(
                context,
                100,
                openAppIntent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
            )
            views.setOnClickPendingIntent(R.id.widget_header, openAppPending)
        }

        var itemIndex = 0
        for (r in 0 until 4) {
            if (r >= rowsNeeded) {
                views.setViewVisibility(rowIds[r], View.GONE)
                continue
            }
            views.setViewVisibility(rowIds[r], View.VISIBLE)

            for (c in 0 until 3) {
                val slotIds = slotGrid[r][c]
                if (c >= cols || itemIndex >= visibleItems.size) {
                    views.setViewVisibility(slotIds.slot, View.GONE)
                    continue
                }

                val (displayText, targetTab) = visibleItems[itemIndex]
                val isMoreButton = needsMore && itemIndex == visibleItems.size - 1
                val accent = if (isMoreButton) {
                    Color.parseColor(if (isDark) "#CBD5E1" else "#4B5563")
                } else {
                    parseColorSafe(targetTab?.color ?: "#3B82F6")
                }

                views.setViewVisibility(slotIds.slot, View.VISIBLE)
                views.setTextViewText(slotIds.btn, displayText)
                views.setTextColor(slotIds.btn, accent)
                views.setInt(slotIds.bg, "setColorFilter", softTint(accent, isDark))
                views.setOnClickPendingIntent(
                    slotIds.slot,
                    createCapturePendingIntent(
                        context,
                        targetTab?.id ?: "task",
                        101 + itemIndex,
                    ),
                )
                itemIndex++
            }
        }

        appWidgetManager.updateAppWidget(appWidgetId, views)
    }

    private fun parseColorSafe(hex: String): Int = try {
        Color.parseColor(hex)
    } catch (_: Exception) {
        Color.parseColor("#3B82F6")
    }

    private fun softTint(color: Int, isDark: Boolean): Int =
        Color.argb(
            if (isDark) 48 else 28,
            Color.red(color),
            Color.green(color),
            Color.blue(color),
        )

    private fun createCapturePendingIntent(
        context: Context,
        category: String,
        requestCode: Int,
    ): PendingIntent {
        val intent = Intent(context, QuickCaptureActivity::class.java).apply {
            putExtra(QuickCaptureActivity.EXTRA_CATEGORY, category)
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK
        }
        return PendingIntent.getActivity(
            context,
            requestCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
    }
}
