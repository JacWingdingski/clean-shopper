interface ProductCardProps {
  name: string
  brand: string
  category: string
  assessment: 'clean' | 'not-clean' | 'unknown'
  onClick: () => void
  onSave?: () => void
  isSaved?: boolean
  onCompare?: () => void
  isInComparison?: boolean
  description?: string
  imageUrl?: string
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
  onCompare,
  isInComparison = false,
  description,
  imageUrl,
}: ProductCardProps) {
  const badge = assessmentConfig[assessment]

  return (
    <article
      data-testid="product-card"
      onClick={onClick}
      className="bg-surface-card rounded-lg shadow-sm border border-neutral-200 flex flex-col w-card shrink-0 transition-shadow duration-normal ease-default hover:shadow-md cursor-pointer overflow-hidden"
    >
      {/* Product image or placeholder */}
      <div className="w-full h-40 shrink-0 bg-neutral-100 overflow-hidden flex items-center justify-center">
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
        ) : (
          <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-neutral-300">
            <rect x="24" y="12" width="32" height="52" rx="4" stroke="currentColor" strokeWidth="2"/>
            <rect x="30" y="8" width="20" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
            <line x1="30" y1="28" x2="50" y2="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <line x1="30" y1="36" x2="46" y2="36" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <line x1="30" y1="44" x2="42" y2="44" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        )}
      </div>

      {/* Card body */}
      <div className="p-6 flex flex-col gap-3 flex-1">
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

      {/* Bottom row: assessment badge + action buttons */}
      <div className="flex items-center justify-between mt-auto pt-2">
        <span className={`text-caption font-medium px-3 py-1 rounded-full ${badge.classes}`}>
          {badge.label}
        </span>

        <div className="flex items-center gap-1">
          {/* Compare toggle */}
          {onCompare && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onCompare()
              }}
              aria-label={isInComparison ? 'Remove from comparison' : 'Add to comparison'}
              className={`transition-colors duration-fast ${isInComparison ? 'text-primary' : 'text-neutral-400 hover:text-neutral-600'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
                <rect x="3" y="4" width="8" height="16" rx="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <rect x="13" y="4" width="8" height="16" rx="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}

          {/* Save (heart) toggle */}
          {onSave && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onSave()
              }}
              aria-label={isSaved ? 'Remove from library' : 'Save to library'}
              className="text-error transition-colors duration-fast"
            >
              {isSaved ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
      </div>
    </article>
  )
}
