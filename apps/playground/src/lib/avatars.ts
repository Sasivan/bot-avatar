// The avatars the site can show: the built-in Rin, the example packs and the ones saved in
// this browser (IndexedDB, made with the Maker).
import { computed, ref } from 'vue';
import type { AvatarAction, AvatarExpression } from '@bot-avatar/core';
import './expressions_and_actions';
import { rinProps } from './rin';
import { saved } from './saved';
import { t } from '../i18n';
// The example packs: fetched by URL, not bundled into the page's JS.
import nadeshikoUrl from '../../../../avatars/nadeshiko.json?url';
import furinaUrl from '../../../../avatars/furina.json?url';
import neuvilletteUrl from '../../../../avatars/neuvillette.json?url';
import aemeathUrl from '../../../../avatars/aemeath.json?url';
import shorekeeperUrl from '../../../../avatars/shorekeeper.json?url';
import kafkaUrl from '../../../../avatars/kafka.json?url';
import nanallyUrl from '../../../../avatars/nanally.json?url';
import cinderellaUrl from '../../../../avatars/cinderella.json?url';
import laevatainUrl from '../../../../avatars/laevatain.json?url';
import minatoUrl from '../../../../avatars/minato.json?url';
import itachiUrl from '../../../../avatars/itachi.json?url';
import luffyUrl from '../../../../avatars/luffy.json?url';
import zoroUrl from '../../../../avatars/zoro.json?url';
import gojoUrl from '../../../../avatars/gojo.json?url';
import megumiUrl from '../../../../avatars/megumi.json?url';

export interface DemoAvatar {
  id: string;
  name: string;
  /** Props for <BotAvatar>. */
  bind: Record<string, unknown>;
}

export const nadeshiko = { pack: nadeshikoUrl };
export const furina = { pack: furinaUrl };
export const neuvillette = { pack: neuvilletteUrl };
export const aemeath = { pack: aemeathUrl };
export const shorekeeper = { pack: shorekeeperUrl };
export const kafka = { pack: kafkaUrl };
export const nanally = { pack: nanallyUrl };
export const cinderella = { pack: cinderellaUrl };
export const laevatain = { pack: laevatainUrl };
export const minato = { pack: minatoUrl };
export const itachi = { pack: itachiUrl };
export const luffy = { pack: luffyUrl };
export const zoro = { pack: zoroUrl };
export const gojo = { pack: gojoUrl };
export const megumi = { pack: megumiUrl };

/** Every avatar: the built-in Rin, the example packs and the saved ones. */
export const allAvatars = computed<DemoAvatar[]>(() => [
  { id: 'rin', name: 'Rin', bind: rinProps },
  { id: 'nadeshiko', name: t('home.list.rows.nadeshiko.name'), bind: nadeshiko },
  { id: 'furina', name: 'Furina', bind: furina },
  { id: 'neuvillette', name: 'Neuvillette', bind: neuvillette },
  { id: 'aemeath', name: 'Aemeath', bind: aemeath },
  { id: 'shorekeeper', name: 'Shorekeeper', bind: shorekeeper },
  { id: 'kafka', name: 'Kafka', bind: kafka },
  { id: 'nanally', name: 'Nanally', bind: nanally },
  { id: 'cinderella', name: 'Cinderella', bind: cinderella },
  { id: 'laevatain', name: 'Laevatain', bind: laevatain },
  { id: 'minato', name: 'Minato Namikaze', bind: minato },
  { id: 'itachi', name: 'Itachi Uchiha', bind: itachi },
  { id: 'luffy', name: 'Monkey D. Luffy', bind: luffy },
  { id: 'zoro', name: 'Roronoa Zoro', bind: zoro },
  { id: 'gojo', name: 'Satoru Gojo', bind: gojo },
  { id: 'megumi', name: 'Megumi Fushiguro', bind: megumi },
  ...saved.value.map((r) => ({ id: r.id, name: r.name, bind: { pack: r.pack } })),
]);

// Avatars switched off in the avatar popup: they are hidden from the panel.
const HIDDEN_KEY = 'bot-avatar:hidden-avatars';
function loadHidden(): string[] {
  try {
    const raw = localStorage.getItem(HIDDEN_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}
export const hiddenAvatarIds = ref<string[]>(loadHidden());

/** The avatars shown in the panel (hidden ones removed). At least one stays visible. */
export const demoAvatars = computed<DemoAvatar[]>(() => {
  const visible = allAvatars.value.filter((a) => !hiddenAvatarIds.value.includes(a.id));
  return visible.length ? visible : allAvatars.value;
});

export function toggleAvatarHidden(id: string) {
  const hidden = hiddenAvatarIds.value;
  if (hidden.includes(id)) {
    hiddenAvatarIds.value = hidden.filter((x) => x !== id);
  } else {
    // keep at least one avatar visible in the panel
    if (allAvatars.value.filter((a) => !hidden.includes(a.id)).length <= 1) return;
    hiddenAvatarIds.value = [...hidden, id];
  }
  try {
    localStorage.setItem(HIDDEN_KEY, JSON.stringify(hiddenAvatarIds.value));
  } catch {
    /* not remembered, fine */
  }
}

export const ACTIONS: AvatarAction[] = ['blink', 'nod', 'shake', 'happy', 'angry'];
export const EXPRESSIONS: AvatarExpression[] = ['neutral', 'happy', 'angry'];
