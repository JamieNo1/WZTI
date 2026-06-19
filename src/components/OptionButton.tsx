type OptionButtonProps = {
  label: 'A' | 'B';
  text: string;
  selected: boolean;
  onClick: () => void;
};

export default function OptionButton({ label, text, selected, onClick }: OptionButtonProps) {
  return (
    <button
      aria-pressed={selected}
      className={[
        'group min-h-[5rem] w-full rounded-3xl border px-4 py-4 text-left text-sm leading-6 transition duration-200',
        'break-words focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canyon-cyan',
        selected
          ? 'border-canyon-gold bg-canyon-gold/15 text-white shadow-[0_0_32px_rgba(248,201,106,0.2)]'
          : 'border-canyon-line bg-slate-950/45 text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] active:border-canyon-cyan active:bg-white/10',
      ].join(' ')}
      onClick={onClick}
      type="button"
    >
      <span className="flex gap-3">
        <span
          className={[
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl text-sm font-black',
            selected ? 'bg-canyon-gold text-slate-950' : 'bg-white/[0.08] text-canyon-gold',
          ].join(' ')}
        >
          {label}
        </span>
        <span className="pt-1">{text}</span>
      </span>
    </button>
  );
}
