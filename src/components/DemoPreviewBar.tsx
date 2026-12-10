import { Sparkles, X, ArrowUpRight } from 'lucide-react';

interface DemoPreviewBarProps {
  visible: boolean;
  onDismiss: () => void;
  onOpenCustomize: () => void;
}

export function DemoPreviewBar({
  visible,
  onDismiss,
  onOpenCustomize,
}: DemoPreviewBarProps) {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Interactive demo preview notice"
      className="sticky top-0 z-50 border-b border-[#F6F1E9]/15 bg-[#1E1611] text-[#F6F1E9]"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5 text-xs sm:text-sm">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C85A32]/20 text-[#F6F1E9]">
            <Sparkles className="h-3.5 w-3.5 text-[#E58A68]" aria-hidden="true" />
          </span>
          <p className="truncate sm:whitespace-normal font-medium tracking-tight text-[#F6F1E9]/95">
            <span className="font-semibold text-[#F6F1E9]">Interactive Cafe Website Demo</span>
            <span className="hidden md:inline text-[#F6F1E9]/75">
              {' '}
              — Built to customize with your cafe&apos;s menu, photos &amp; branding
            </span>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCustomize}
            className="btn-tactile inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#C85A32] px-3.5 py-1.5 text-xs font-semibold text-[#F6F1E9] hover:bg-[#D6683F] sm:text-sm cursor-pointer"
          >
            <span>Customize for Your Cafe</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss demo preview bar"
            className="btn-tactile inline-flex h-9 w-9 items-center justify-center rounded-full text-[#F6F1E9]/70 hover:bg-[#F6F1E9]/10 hover:text-[#F6F1E9] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
