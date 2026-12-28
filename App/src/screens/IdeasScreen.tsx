import React from 'react';
import { CategorySectionScreen } from './CategorySectionScreen';

/**
 * Ideas & Long-Term Goals screen for capturing concepts without deadline pressure.
 */
export function IdeasScreen() {
  return (
    <CategorySectionScreen
      category="idea"
      title="Ideas & Goals"
      subtitle="Things I want to build or achieve"
      placeholder="Capture an idea or goal..."
      emptyTitle="No ideas captured yet"
      emptySubtitle="Save a project concept or long-term goal before it fades."
      showCheckbox={false}
    />
  );
}
