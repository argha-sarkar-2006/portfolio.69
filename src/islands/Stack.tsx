import FlowingMenu from '../../components/FlowingMenu';
import { skills } from '../data/profile';

const items = skills.map((group, i) => ({
  text: group.name,
  marquee: group.tools.join('  ·  '),
  meta: String(i + 1).padStart(2, '0')
}));

export default function Stack() {
  return (
    <div className="w-full" style={{ height: `${skills.length * 88}px` }}>
      <FlowingMenu
        items={items}
        ariaLabel="Tech stack"
        direction="alternate"
        bgColor="#0d0d0d"
        textColor="#f4f4f4"
        marqueeBgColor="#f4f4f4"
        marqueeTextColor="#0d0d0d"
        borderColor="rgba(255,255,255,0.12)"
        showIndex
      />
    </div>
  );
}
