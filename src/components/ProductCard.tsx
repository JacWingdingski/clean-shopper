type SafetyScore = 'clean' | 'caution' | 'avoid'

interface ProductCardProps {
  name: string
  score: SafetyScore
  category: string
  description: string
}

const scoreBadge: Record<SafetyScore, { label: string; classes: string }> = {
  clean: {
    label: 'Clean',
    classes: 'bg-primary-subtle text-primary-dark',
  },
  caution: {
    label: 'Caution',
    classes: 'bg-warning/10 text-warning',
  },
  avoid: {
    label: 'Avoid',
    classes: 'bg-error/10 text-error',
  },
}

export default function ProductCard({
  name,
  score,
  category,
  description,
}: ProductCardProps) {
  const badge = scoreBadge[score]

  return (
    <article className="bg-surface-card rounded-lg shadow-sm border border-neutral-200 p-6 flex flex-col gap-3 transition-shadow duration-normal ease-default hover:shadow-md">

      {/* Header row: name + badge */}
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-h3 font-medium text-neutral-800 leading-snug">
          {name}
        </h3>
        <span className={`shrink-0 text-caption font-medium px-3 py-1 rounded-sm ${badge.classes}`}>
          {badge.label}
        </span>
      </div>

      {/* Category tag */}
      <span className="self-start text-caption text-neutral-500 bg-neutral-100 px-2 py-1 rounded-sm">
        {category}
      </span>

      {/* Description */}
      <p className="text-small text-neutral-600 leading-relaxed">
        {description}
      </p>

    </article>
  )
}
