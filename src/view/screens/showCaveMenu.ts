import { element } from '../dom';
import { type CaveMenu, MENU_COLUMNS, type MenuCave } from './caveMenu';

let shown: { menu: CaveMenu; selectedId: string } | undefined;

export function showCaveMenu(menu: CaveMenu | undefined): void {
  const container = element('caves');
  container.hidden = !menu;
  if (menu && shown?.menu === menu && shown.selectedId === menu.selectedId) return;
  shown = menu && { menu, selectedId: menu.selectedId };
  if (!menu) return;

  container.style.setProperty('--columns', String(MENU_COLUMNS));
  container.replaceChildren(
    ...menu.series.flatMap(({ name, caves }) => {
      const heading = document.createElement('h2');
      heading.textContent = name;
      const list = document.createElement('ol');
      list.append(...caves.map((cave) => tile(cave, cave.id === menu.selectedId)));
      return [heading, list];
    }),
  );
  container.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
}

function tile({ number, unlocked, bestScore }: MenuCave, selected: boolean): HTMLElement {
  const item = document.createElement('li');
  item.className = !unlocked ? 'locked' : bestScore === undefined ? 'open' : 'completed';
  if (selected) item.setAttribute('aria-current', 'true');
  const status = document.createElement('small');
  status.textContent = !unlocked ? 'locked' : bestScore === undefined ? 'new' : `✓ ${bestScore}`;
  item.append(String(number), status);
  return item;
}
