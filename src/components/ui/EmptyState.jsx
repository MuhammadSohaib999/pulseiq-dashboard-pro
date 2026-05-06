import { cn } from '../../lib/utils';

export function EmptyState({ icon: Icon, headline, body, ctaText, onCtaClick, className }) {
  return (
    <div className={cn("flex flex-col items-center justify-center p-12 text-center border-[0.5px] border-dashed border-border rounded-[12px] bg-surface/50 animate-fast", className)}>
      <div className="w-12 h-12 rounded-full bg-border/50 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-textSecondary" strokeWidth={1.5} />
      </div>
      <h3 className="text-lg font-medium text-textPrimary mb-2">{headline}</h3>
      <p className="text-sm text-textSecondary max-w-[300px] mb-6">{body}</p>
      {ctaText && (
        <button
          onClick={onCtaClick}
          className="px-4 py-2 bg-accent text-surface rounded-[8px] font-medium text-sm hover:opacity-90 transition-opacity"
        >
          {ctaText}
        </button>
      )}
    </div>
  );
}
