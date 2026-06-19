import type { ButtonHTMLAttributes, ReactNode } from 'react';

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export default function PrimaryButton({
  children,
  className = '',
  type = 'button',
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      className={[
        'min-h-[3.25rem] rounded-2xl bg-gradient-to-r from-canyon-gold to-[#FFE7A3] px-5 py-3.5',
        'text-base font-black leading-6 text-slate-950 shadow-[0_18px_45px_rgba(248,201,106,0.22)]',
        'transition duration-200 active:scale-[0.98] active:brightness-95 disabled:cursor-not-allowed disabled:opacity-60',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canyon-cyan',
        className,
      ].join(' ')}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}
