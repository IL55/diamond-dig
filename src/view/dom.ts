export function element(id: string): HTMLElement {
  const found = document.getElementById(id);
  if (!found) throw new Error(`The page has no #${id}`);
  return found;
}

export function setText(id: string, text: string): void {
  const target = element(id);
  if (target.textContent !== text) target.textContent = text;
}

export const button = (id: string): HTMLButtonElement => element(id) as HTMLButtonElement;
export const textArea = (id: string): HTMLTextAreaElement => element(id) as HTMLTextAreaElement;
