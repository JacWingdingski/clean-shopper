interface ProductCardProps {
  name: string
  brand: string
  category: string
  assessment: 'clean' | 'not-clean' | 'unknown'
  onClick: () => void
  onSave?: () => void
  isSaved?: boolean
  description?: string
}

const assessmentConfig: Record<
  ProductCardProps['assessment'],
  { label: string; classes: string }
> = {
  clean: {
    label: 'Clean',
    classes: 'bg-primary-subtle text-primary-dark',
  },
  'not-clean': {
    label: 'Not Clean',
    classes: 'bg-error/10 text-error',
  },
  unknown: {
    label: 'Unassessed',
    classes: 'bg-neutral-100 text-neutral-500',
  },
}

export default function ProductCard({
  name,
  brand,
  category,
  assessment,
  onClick,
  onSave,
  isSaved = false,
  description,
}: ProductCardProps) {
  const badge = assessmentConfig[assessment]

  return (
    <article
      onClick={onClick}
      className="bg-surface-card rounded-lg shadow-sm border border-neutral-200 p-6 flex flex-col gap-3 transition-shadow duration-normal ease-default hover:shadow-md cursor-pointer"
    >
      {/* Name + Brand */}
      <div className="flex flex-col gap-1">
        <h3 className="text-h4 font-medium text-neutral-800">
          {name}
        </h3>
        <span className="text-small text-neutral-500">{brand}</span>
      </div>

      {/* Category */}
      <span className="self-start text-caption text-neutral-400">
        {category}
      </span>

      {/* Description (optional) */}
      {description && (
        <p className="text-small text-neutral-600 leading-relaxed">
          {description}
        </p>
      )}

      {/* Bottom row: assessment badge + save button */}
      <div className="flex items-center justify-between mt-auto pt-2">
        <span className={`text-caption font-medium px-3 py-1 rounded-full ${badge.classes}`}>
          {badge.label}
        </span>

        {onSave && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onSave()
            }}
            aria-label={isSaved ? 'Remove from library' : 'Save to library'}
            className={`text-small font-medium transition-colors duration-fast ${
              isSaved
                ? 'text-primary'
                : 'text-neutral-400 hover:text-primary'
            }`}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
        )}
      </div>
    </article>
  )
}
