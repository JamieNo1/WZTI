import type { ReactNode } from 'react';

type MobileContainerProps = {
  children: ReactNode;
};

export default function MobileContainer({ children }: MobileContainerProps) {
  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden px-4 py-5 text-slate-50 sm:py-7">
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-70">
        <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-canyon-cyan/10 blur-3xl" />
        <div className="absolute bottom-12 right-0 h-56 w-56 rounded-full bg-canyon-pink/10 blur-3xl" />
      </div>
      <div className="mx-auto flex min-h-[calc(100dvh-2.5rem)] w-full max-w-[430px] flex-col break-words sm:min-h-[calc(100dvh-3.5rem)]">
        {children}
      </div>
    </main>
  );
}
