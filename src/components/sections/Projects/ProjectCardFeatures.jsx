export default function ProjectCardFeatures({ features, color }) {
  return (
    <div className="flex flex-wrap gap-1.5 mb-2 sm:mb-4 min-h-0 sm:min-h-[44px]">
      {features.slice(0, 3).map((f) => (
        <span
          key={f}
          className="inline-flex items-center text-[9px] font-medium px-2 py-1 rounded-md h-[20px]"
          style={{
            color,
            background: color + '12',
            border: `1px solid ${color}25`,
          }}
        >
          {f}
        </span>
      ))}
      {features.length > 3 && (
        <span className="inline-flex items-center justify-center text-[9px] font-medium px-2 py-1 rounded-md border border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 h-[20px]">
          +{features.length - 3}
        </span>
      )}
    </div>
  )
}
