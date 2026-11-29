import { useUIStore, type QualityLevel } from '../../store/useUIStore'

const LABELS: Record<QualityLevel, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

export function QualityToggle() {
  const quality = useUIStore((s) => s.quality)
  const cycleQuality = useUIStore((s) => s.cycleQuality)

  return (
    <button
      type="button"
      onClick={cycleQuality}
      title={`Visual quality: ${LABELS[quality]}. Click to change.`}
      aria-label={`Visual quality: ${LABELS[quality]}. Click to change.`}
      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent cursor-pointer"
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{
          backgroundColor:
            quality === 'high' ? 'var(--color-pass)' : quality === 'medium' ? 'var(--color-accent)' : 'var(--color-warn)',
        }}
        aria-hidden="true"
      />
      Quality · {LABELS[quality]}
    </button>
  )
}
