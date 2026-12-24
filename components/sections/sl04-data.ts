import { adsSafeText, cleanList, cleanText } from './kit';
import type { LandingRegistryEntry } from './types';

export interface Sl04Data {
  name: string;
  ingredients: string[];
  experience: string[];
  brew?: {
    amount?: string;
    temperature?: string;
    time?: string;
    note?: string;
    steps: Array<{ title: string; detail: string }>;
  };
}

/** Dữ liệu thuần cho SL-04. Chữ đã qua adsSafeText; câu mang nhãn y khoa bị bỏ. Không có gì để hiện thì null. */
export function sl04Data(page: LandingRegistryEntry): Sl04Data | null {
  const p = page.product;
  if (!p) return null;
  const ingredients = cleanList(p.ingredients);
  const experience = cleanList(p.experience);

  let brew: Sl04Data['brew'];
  const b = p.brew;
  if (b) {
    const amount = cleanText(b.amount);
    const temperature = cleanText(b.temperature);
    const time = cleanText(b.time);
    const note = cleanText(b.note);
    // Bước pha: dùng bước người dùng nhập; nếu không có thì dựng từ 3 thông số thật, thiếu thông số nào bỏ bước đó.
    const given = (b.steps ?? [])
      .map((s) => ({ title: adsSafeText(s.title), detail: cleanText(s.detail) }))
      .filter((s): s is { title: string; detail: string } => Boolean(s.detail));
    const derived = [
      amount && { title: 'Cho trà vào ấm', detail: amount },
      temperature && { title: 'Rót nước', detail: `Nước ${temperature}` },
      time && { title: 'Hãm trà', detail: `Hãm ${time}` },
    ].filter((s): s is { title: string; detail: string } => Boolean(s));
    const steps = (given.length > 0 ? given : derived).slice(0, 3);
    if (steps.length > 0 || amount || temperature || time) brew = { amount, temperature, time, note, steps };
  }

  if (ingredients.length === 0 && experience.length === 0 && !brew) return null;
  return { name: adsSafeText(p.name), ingredients, experience, brew };
}
