import React from 'react';
import { CategorySectionScreen } from './CategorySectionScreen';

/**
 * Curiosity & Knowledge screen for unfamiliar words, questions, and topics.
 */
export function CuriosityScreen() {
  return (
    <CategorySectionScreen
      category="curiosity"
      title="Curiosity"
      subtitle="Things I want to learn or understand"
      placeholder="Save a word, question, or topic..."
      emptyTitle="Nothing in your curiosity list"
      emptySubtitle="Jot down unfamiliar words or questions to explore later."
      showCheckbox
    />
  );
}
