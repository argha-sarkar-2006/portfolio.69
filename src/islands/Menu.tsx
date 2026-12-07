import StaggeredMenu from '../../components/StaggeredMenu';
import { profile } from '../data/profile';
import { openChat } from './ChatSidebar';

const items = [
  { label: 'Home', ariaLabel: 'Go to the top', link: '#home' },
  { label: 'About', ariaLabel: 'About Argha', link: '#about' },
  { label: 'Journey', ariaLabel: 'Education and journey', link: '#experience' },
  { label: 'Projects', ariaLabel: 'Projects', link: '#projects' },
  { label: 'Stack', ariaLabel: 'Tech stack', link: '#stack' },
  { label: 'Services', ariaLabel: 'Services', link: '#services' },
  { label: 'Contact', ariaLabel: 'Contact', link: '#contact' }
];

const socials = [
  { label: 'GitHub', link: profile.github },
  { label: 'Email', link: `mailto:${profile.email}` }
];

export default function Menu() {
  return (
    <StaggeredMenu
      isFixed
      className="echo-menu"
      position="right"
      colors={['#d4d4d4', '#1a1a1a']}
      accentColor="#000000"
      menuButtonColor="#000000"
      openMenuButtonColor="#000000"
      changeMenuColorOnOpen={false}
      items={items}
      socialItems={socials}
      topAction={{ label: 'Ask on AI ✦', onClick: openChat }}
    />
  );
}
