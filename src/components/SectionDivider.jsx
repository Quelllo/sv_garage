// Purposeful section dividers that create visual rhythm
// Not generic lines, but contextual visual breaks

function SectionDivider({ variant = 'default' }) {
  if (variant === 'accent') {
    return (
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/30 to-transparent" />
        </div>
      </div>
    )
  }

  return (
    <div className="py-8 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="h-px bg-[var(--color-border)]" />
      </div>
    </div>
  )
}

export default SectionDivider

