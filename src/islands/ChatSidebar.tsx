// Basic chat assistant panel. Layout is intentionally plain: the design is still to come.
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { gsap } from 'gsap';
import ThoughtLine from '../../components/ThoughtLine';
import { matchAnswer, suggestions } from '../data/bot';

const OPEN_EVENT = 'echo:open-chat';
export const openChat = () => window.dispatchEvent(new Event(OPEN_EVENT));

interface Message {
  from: 'bot' | 'user';
  text: string;
}

const GREETING: Message = {
  from: 'bot',
  text: "Hi! I'm Argha's assistant. Ask me about his projects, skills, education or availability."
};

export default function ChatSidebar() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [thinking, setThinking] = useState(false);
  const [draft, setDraft] = useState('');
  const panelRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener(OPEN_EVENT, onOpen);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useLayoutEffect(() => {
    gsap.set(panelRef.current, { xPercent: 100 });
    gsap.set(backdropRef.current, { autoAlpha: 0 });
  }, []);

  useEffect(() => {
    gsap.to(panelRef.current, { xPercent: open ? 0 : 100, duration: open ? 0.6 : 0.4, ease: open ? 'power4.out' : 'power3.in' });
    gsap.to(backdropRef.current, { autoAlpha: open ? 1 : 0, duration: 0.4 });
    if (open) setTimeout(() => inputRef.current?.focus(), 350);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, thinking]);

  const ask = (question: string) => {
    const q = question.trim();
    if (!q || thinking) return;
    setDraft('');
    setMessages(m => [...m, { from: 'user', text: q }]);
    setThinking(true);
    setTimeout(() => {
      setMessages(m => [...m, { from: 'bot', text: matchAnswer(q) }]);
      setThinking(false);
    }, 1300);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
  };

  return (
    <div className={`fixed inset-0 z-[60] ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div ref={backdropRef} className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
      <aside
        ref={panelRef}
        className={`absolute right-0 top-0 flex h-full w-full flex-col bg-white text-neutral-900 sm:w-[420px] ${open ? 'shadow-2xl' : ''}`}
        role="dialog"
        aria-label="Ask on AI"
      >
        <header className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-400">Ask on AI</p>
            <h2 className="text-lg font-black uppercase tracking-tight">Ask about Argha</h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 text-neutral-600 hover:border-black hover:text-black"
            aria-label="Close chat"
          >
            ✕
          </button>
        </header>

        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
          {messages.map((m, i) => (
            <p
              key={i}
              className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.from === 'user' ? 'ml-auto bg-black text-white' : 'bg-neutral-100 text-neutral-800'
              }`}
            >
              {m.text}
            </p>
          ))}
          {thinking ? (
            <ThoughtLine
              working
              label="Thinking…"
              steps={['Reading the resume', 'Finding the answer']}
              fontSize={14}
              showTimer={false}
              collapsible={false}
              color="#525252"
            />
          ) : null}
        </div>

        <div className="border-t border-neutral-200 px-6 py-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestions.map(s => (
              <button
                key={s}
                type="button"
                onClick={() => ask(s)}
                disabled={thinking}
                className="rounded-full border border-neutral-300 px-3 py-1.5 text-xs text-neutral-700 hover:border-black hover:text-black disabled:opacity-40"
              >
                {s}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="flex gap-2">
            <input
              ref={inputRef}
              value={draft}
              onChange={e => setDraft(e.target.value)}
              placeholder="Ask a question…"
              className="flex-1 rounded-full border border-neutral-300 px-4 py-2.5 text-sm focus:border-black focus:ring-0"
            />
            <button
              type="submit"
              disabled={thinking || !draft.trim()}
              className="rounded-full bg-black px-5 text-xs font-bold uppercase tracking-wider text-white disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </div>
      </aside>
    </div>
  );
}
