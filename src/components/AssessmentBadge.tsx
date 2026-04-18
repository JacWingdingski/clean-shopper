interface AssessmentBadgeProps {
  assessment: 'clean' | 'not-clean' | 'unknown'
  size?: 'sm' | 'md'
}

const config = {
  clean:     { label: 'Clean',      classes: 'bg-primary-subtle text-primary-dark' },
  'not-clean': { label: 'Not Clean', classes: 'bg-error/10 text-error' },
  unknown:   { label: 'Unassessed', classes: 'bg-neutral-100 text-neutral-500' },
}

export default function AssessmentBadge({ assessment, size = 'sm' }: AssessmentBadgeProps) {
  const { label, classes } = config[assessment]
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 rounded-full font-medium
        ${classes}
        ${size === 'sm' ? 'text-caption px-3 py-1' : 'text-small px-4 py-1.5'}
      `}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
      {label}
    </span>
  )
}
