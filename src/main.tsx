// Mounts the React components ("islands") into slots in index.html.
// The rest of the page stays plain HTML and JS.
import './styles.css';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import SpecularButton from '../components/SpecularButton';
import GradualBlur from '../components/GradualBlur';
import Adopt from './islands/Adopt';
import About from './islands/About';
import Projects from './islands/Projects';
import Stack from './islands/Stack';
import Menu from './islands/Menu';
import ChatSidebar from './islands/ChatSidebar';
import Loader from './islands/Loader';

const mount = (id: string, node: ReactNode) => {
  const host = document.getElementById(id);
  if (host) createRoot(host).render(node);
};

const mountFloating = (node: ReactNode) => {
  const host = document.createElement('div');
  document.body.appendChild(host);
  createRoot(host).render(node);
};

mount('loader-root', <Loader />);
mount('about-root', <About />);
mount('projects-root', <Projects />);
mount('stack-root', <Stack />);
mountFloating(<Menu />);
mountFloating(<ChatSidebar />);
mountFloating(<GradualBlur target="page" position="bottom" height="3.5rem" strength={1.2} layers={5} autoHide zIndex={30} />);

// <span data-specular data-label="…" data-action="globalFn" | data-href="…" data-variant="light|dark" data-type="submit">
const specularThemes = {
  dark: {},
  light: { textColor: '#111111', tint: '#000000', lineColor: '#000000', baseColor: '#c4c4c4' }
};
document.querySelectorAll<HTMLElement>('[data-specular]').forEach(host => {
  const { label = '', action, href, variant = 'dark', type = 'button' } = host.dataset;
  const onClick = action
    ? () => (window as unknown as Record<string, () => void>)[action]?.()
    : href
      ? () => window.open(href, href.startsWith('mailto:') ? '_self' : '_blank', 'noopener')
      : undefined;
  createRoot(host).render(
    <SpecularButton
      size="md"
      type={type as 'button' | 'submit'}
      onClick={onClick}
      {...specularThemes[variant as keyof typeof specularThemes]}
    >
      {label}
    </SpecularButton>
  );
});

// <div data-reveal data-reveal-delay="0.1"> fades and lifts in on scroll.
document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(node => {
  const host = document.createElement('div');
  node.before(host);
  createRoot(host).render(<Adopt node={node} delay={Number(node.dataset.revealDelay ?? 0)} />);
});
