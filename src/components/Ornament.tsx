/** Hand-drawn style squiggle divider used under every section title. */
export default function Ornament({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 16" width="78" height="11" aria-hidden="true"
      className={`mx-auto mt-3 mb-1 block ${className}`}
    >
      <path
        d="M2 9c10-9 20 5 30-1s20-9 29-2 19 9 29 2 18-6 28-1"
        fill="none" stroke="#C89587" strokeWidth="1.3" strokeLinecap="round"
      />
    </svg>
  )
}
