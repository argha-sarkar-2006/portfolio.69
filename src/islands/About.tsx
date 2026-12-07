import ScrollExpand from '../../components/ScrollExpand';
import background from '../../assets/about_starry_castle_hq.jpg';
import { profile } from '../data/profile';

export default function About() {
  return (
    <ScrollExpand
      useWindowScroll
      src={background}
      alt="Monochrome painting of a castle under a swirling night sky"
      title="ABOUT ME"
      scrollHint="Scroll to expand"
      scrollDistance={1.1}
      holdDistance={0.5}
      overlayScrim={0.72}
      className="bg-[#0d0d0d]"
    >
      <div className="max-w-3xl rounded-3xl bg-black/60 p-6 text-white backdrop-blur-md md:p-10">
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.25em] text-neutral-400">
          {profile.role} · {profile.location}
        </p>
        <p className="text-base leading-relaxed md:text-xl">{profile.about}</p>
        <p className="mt-4 text-sm leading-relaxed text-neutral-300 md:text-base">{profile.lookingFor}</p>
      </div>
    </ScrollExpand>
  );
}
