interface IngredientBadgeProps {
  name: string
  rating: 'safe' | 'moderate' | 'hazardous' | 'unknown'
  score?: number
}

const ratingClasses = {
  safe:      'bg-primary-subtle text-primary-dark',
  moderate:  'bg-warning/10 text-warning',
  hazardous: 'bg-error/10 text-error',
  unknown:   'bg-neutral-100 text-neutral-600',
}

export default function IngredientBadge({ name, rating, score }: IngredientBadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 rounded-full text-caption font-medium px-3 py-1
        ${ratingClasses[rating]}
      `}
    >
      {name}
      {score !== undefined && (
        <>
          <span className="opacity-40">·</span>
          <span className="font-mono">{score}</span>
        </>
      )}
    </span>
  )
}
