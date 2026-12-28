import React from 'react';
import { CategorySectionScreen } from './CategorySectionScreen';

/**
 * Daily Tasks screen for immediate actionable items.
 */
export function TasksScreen() {
  return (
    <CategorySectionScreen
      category="task"
      title="Daily Tasks"
      subtitle="Things I need to do today"
      placeholder="Add a task for today..."
      emptyTitle="No tasks for today"
      emptySubtitle="Add something small you want to finish today."
      showCheckbox
    />
  );
}
