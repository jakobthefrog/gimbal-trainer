import type { Setting } from '../content/types'
import { StatusTag } from './ui'

export const SettingsCard = ({ settings }: { settings: Setting[] }) => (
  <dl className="settings">
    {settings.map((s) => (
      <div key={s.label}>
        <dt>{s.label}</dt>
        <dd><strong>{s.value}</strong>{s.note && <span>{s.note}</span>}<StatusTag status={s.status} /></dd>
      </div>
    ))}
  </dl>
)
