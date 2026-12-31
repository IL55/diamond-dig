import { element, setText } from '../dom';
import type { ScreenContent } from './content';

export function showScreen(content: ScreenContent | undefined): void {
  element('screen').hidden = !content;
  if (!content) return;
  setText('screen-title', content.title);
  setText('screen-message', content.message);
  element('controls').hidden = !content.showControls;
}
