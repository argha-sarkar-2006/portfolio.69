import type { KeyboardEvent, MouseEvent } from 'react';
import AnimatedContent from '../../components/AnimatedContent';
import DriftWall, { type DriftWallItem } from '../../components/DriftWall';
import { projects, type Project } from '../data/profile';

declare global {
  interface Window {
    openProjectModal?: (data: object) => void;
  }
}

const COLUMNS = 7;
const ROWS = 6;
/** Extra scroll (in viewport heights) the section stays pinned for. */
const PIN = 0.6;

// Small seeded random generator, so the mix is varied but the same on every visit.
const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/**
 * grid[col][row] = project index. Every column shows a shuffled mix of all projects,
 * and a tile never repeats the one above it or the one to its left.
 */
const buildGrid = () => {
  const rand = random(2026);
  const grid: number[][] = [];
  for (let c = 0; c < COLUMNS; c++) {
    const col: number[] = [];
    for (let r = 0; r < ROWS; r++) {
      const banned = new Set([col[r - 1], grid[c - 1]?.[r]]);
      const options = projects.map((_, i) => i).filter(i => !banned.has(i));
      // Prefer projects this column has shown least, then pick randomly among them.
      const fewest = Math.min(...options.map(i => col.filter(x => x === i).length));
      const pool = options.filter(i => col.filter(x => x === i).length === fewest);
      col.push(pool[Math.floor(rand() * pool.length)]);
    }
    grid.push(col);
  }
  return grid;
};

// DriftWall puts item i into column i % COLUMNS, so lay the grid out row by row.
const grid = buildGrid();
const tiles: DriftWallItem[] = [];
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLUMNS; c++) {
    const p = projects[grid[c][r]];
    tiles.push({ image: p.cover, title: p.title });
  }
}

// Shape expected by openProjectModal() in index.html.
const openProject = (p: Project) =>
  window.openProjectModal?.({
    subtitle: p.category,
    title: p.title,
    description: p.description,
    stats: p.stats,
    deliverables: p.highlights,
    tools: p.tools,
    link: p.link
  });

const projectFromTile = (target: EventTarget) => {
  const tile = (target as HTMLElement).closest('[data-tile-id]');
  const title = tile?.querySelector('img')?.alt;
  return projects.find(p => p.title === title);
};

export default function Projects() {
  const onClick = (e: MouseEvent) => {
    const p = projectFromTile(e.target);
    if (p) openProject(p);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const p = projectFromTile(e.target);
    if (p) {
      e.preventDefault();
      openProject(p);
    }
  };

  return (
    // The outer block is taller than the screen; the inner stage sticks to the top
    // while that extra height scrolls past, so the wall stays full screen for a moment.
    <div className="relative" style={{ height: `${(1 + PIN) * 100}svh` }}>
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-[#0d0d0d]">
        <div className="absolute inset-0" onClick={onClick} onKeyDown={onKeyDown}>
          <DriftWall
            items={tiles}
            columns={COLUMNS}
            tileWidth={260}
            tileHeight={174}
            overlayColor="#0d0d0d"
            grayscale
          />
        </div>

        {/* Heading over the wall; the gradient keeps it readable. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-[#0d0d0d] via-[#0d0d0d]/70 to-transparent px-6 pb-16 pt-24 md:px-14">
          <AnimatedContent distance={40} duration={0.9} blur={6}>
            <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-4 text-white md:flex-row md:items-end">
              <h2 className="text-4xl font-black uppercase tracking-tight md:text-6xl">PROJECTS</h2>
              <p className="max-w-sm text-xs font-medium uppercase tracking-wider text-neutral-400">
                Tap a tile to open the project. AI agents, automation and Web3 apps from my resume.
              </p>
            </div>
          </AnimatedContent>
        </div>

        {/* Project buttons, kept above the page's bottom blur. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d0d0d] to-transparent px-6 pb-20 pt-16 md:px-14">
          <ul className="pointer-events-auto mx-auto flex max-w-[1400px] flex-wrap gap-2.5">
            {projects.map(p => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => openProject(p)}
                  className="rounded-full border border-white/25 bg-black/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-200 backdrop-blur transition hover:border-white hover:text-white"
                >
                  {p.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
