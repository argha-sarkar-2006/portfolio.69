// Scripted answers for the "Ask on AI" chat. No API, no backend: every
// answer is built from profile.ts, so updating the resume data updates the bot.
import { education, profile, projects, skills } from './profile';

export interface BotEntry {
  id: string;
  /** Lower-case words or phrases that suggest a question is about this entry. */
  keywords: string[];
  answer: string;
}

const list = (items: string[]) => items.join(', ');

export const entries: BotEntry[] = [
  {
    id: 'about',
    keywords: ['who', 'about', 'yourself', 'argha', 'introduce', 'background'],
    answer: `${profile.name} is an ${profile.role.toLowerCase()} based in ${profile.location}. ${profile.about}`
  },
  {
    id: 'projects',
    keywords: ['projects', 'project', 'built', 'work', 'portfolio', 'made'],
    answer: `Argha has built ${projects.length} main projects: ${list(projects.map(p => p.title))}. Ask about any of them by name for details.`
  },
  ...projects.map(p => ({
    id: `project:${p.id}`,
    keywords: [p.title.toLowerCase(), p.id, ...p.tools.map(t => t.toLowerCase())],
    answer: `${p.title} (${p.category}): ${p.description}${p.stats ? ` ${p.stats}.` : ''}${p.link ? ` Code: ${p.link}` : ''}`
  })),
  {
    id: 'skills',
    keywords: ['skills', 'stack', 'tech', 'technologies', 'tools', 'languages', 'know'],
    answer: skills.map(g => `${g.name}: ${list(g.tools)}`).join('. ') + '.'
  },
  {
    id: 'education',
    keywords: ['education', 'study', 'college', 'degree', 'btech', 'b.tech', 'university', 'cgpa', 'school'],
    answer: education.map(e => `${e.title}, ${e.place} (${e.years}${e.note ? `, ${e.note}` : ''})`).join('. ') + '.'
  },
  {
    id: 'hire',
    keywords: ['hire', 'internship', 'intern', 'available', 'job', 'looking', 'opportunity'],
    answer: `${profile.lookingFor} Reach out at ${profile.email}.`
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'reach', 'mail', 'github', 'connect'],
    answer: `Email: ${profile.email}. GitHub: ${profile.github}.`
  }
];

export const fallback = `I only know what's on Argha's resume. Try asking about projects, skills, education or availability, or email ${profile.email}.`;

export const suggestions = ['Who is Argha?', 'What projects has he built?', 'Tell me about MilestoneLock', 'Is he open to internships?'];

/**
 * Pick the answer for a visitor's question.
 * Returns the best entry's answer, or `fallback` when nothing fits.
 */
export function matchAnswer(question: string): string {
  // Pad with spaces and turn punctuation into spaces so keywords match whole words
  // ("ai" must not match inside "maintain"), while dotted or hyphenated names
  // such as "auth-x", "next.js" and "b.tech" stay intact.
  const q = ` ${question.toLowerCase().replace(/[^a-z0-9.\-+ ]/g, ' ').replace(/\.(\s|$)/g, ' ')} `;
  const hits = (keyword: string) => q.includes(` ${keyword} `) || q.includes(` ${keyword}s `);

  let best: BotEntry | null = null;
  let bestScore = 0;
  for (const entry of entries) {
    // A project's own name is a much stronger signal than a generic word like "project".
    const score = entry.keywords.reduce((sum, k, i) => sum + (hits(k) ? (entry.id.startsWith('project:') && i < 2 ? 3 : 1) : 0), 0);
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  return best ? best.answer : fallback;
}
