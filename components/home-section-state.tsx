"use client"

interface SectionLoadingHintProps {
  waking: boolean
  message: string
}

export function SectionLoadingHint({ waking, message }: SectionLoadingHintProps) {
  return (
    <p
      aria-live="polite"
      className={`mt-4 min-h-5 text-xs font-mono text-[#ea580c] ${waking ? "" : "sr-only"}`}
    >
      {waking ? message : "Loading section content"}
    </p>
  )
}

interface SectionErrorStateProps {
  section: string
  onRetry: () => void
}

export function SectionErrorState({ section, onRetry }: SectionErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 border-2 border-[#ea580c]/50 bg-background/80 p-5"
    >
      <p className="text-sm font-mono text-foreground">
        Couldn&apos;t load {section}. Your portfolio is still here; try again in a moment.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="border border-[#ea580c] px-4 py-2 text-xs font-mono uppercase tracking-widest text-[#ea580c] transition-colors hover:bg-[#ea580c] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ea580c]"
      >
        Retry {section}
      </button>
    </div>
  )
}
