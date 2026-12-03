export default function SettingsField({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div>
      <label className="text-xs font-medium text-body-muted">{label}</label>
      <input
        defaultValue={value}
        className="mt-1 w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm text-heading outline-none focus:border-brand"
      />
    </div>
  )
}
