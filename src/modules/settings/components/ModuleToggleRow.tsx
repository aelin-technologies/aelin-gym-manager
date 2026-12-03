import { useState } from 'react'

export default function ModuleToggleRow({
  label,
  description,
  defaultEnabled = true,
}: {
  label: string
  description: string
  defaultEnabled?: boolean
}) {
  const [enabled, setEnabled] = useState(defaultEnabled)

  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm font-medium text-heading">{label}</p>
        <p className="text-xs text-body-muted">{description}</p>
      </div>
      <button
        type="button"
        onClick={() => setEnabled((e) => !e)}
        className={`relative h-6 w-11 rounded-full transition ${
          enabled ? 'bg-brand' : 'bg-surface-muted'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
            enabled ? 'left-5' : 'left-0.5'
          }`}
        />
      </button>
    </div>
  )
}
