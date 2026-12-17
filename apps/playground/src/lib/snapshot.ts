import { domToPng } from 'modern-screenshot';

/**
 * Captures the avatar + props + active reactions + avatar-scoped filter container
 * with true transparent background (alpha channel), excluding hitboxes & stage backdrop.
 */
export async function captureTransparentSnapshot(targetEl: HTMLElement, filenamePrefix = 'bot-avatar'): Promise<void> {
  const dataUrl = await domToPng(targetEl, {
    backgroundColor: null,
    scale: 2,
    filter(node) {
      if (!(node instanceof Element)) return true;
      if (node.classList.contains('hitbox') || node.classList.contains('snapshot-ignore')) {
        return false;
      }
      return true;
    },
  });

  const a = document.createElement('a');
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  a.href = dataUrl;
  a.download = `${filenamePrefix}-${stamp}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
