export default function Skeleton({ className = '', count = 1 }) {
  return (
    <>
      {Array(count).fill(0).map((_, i) => (
        <div
          key={i}
          className={`bg-slate-800 rounded animate-pulse ${className}`}
        />
      ))}
    </>
  )
}
