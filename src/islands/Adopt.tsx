import { useCallback } from 'react';
import AnimatedContent from '../../components/AnimatedContent';

interface AdoptProps {
  /** Existing page element to reveal. It is moved, not copied, so its ids and listeners keep working. */
  node: HTMLElement;
  delay?: number;
}

/** Wraps an element that already exists in index.html with AnimatedContent's scroll reveal. */
export default function Adopt({ node, delay = 0 }: AdoptProps) {
  const slot = useCallback(
    (el: HTMLDivElement | null) => {
      if (el && node.parentElement !== el) el.appendChild(node);
    },
    [node]
  );

  return (
    <AnimatedContent distance={48} duration={0.9} blur={6} delay={delay} threshold={0.12}>
      <div ref={slot} />
    </AnimatedContent>
  );
}
