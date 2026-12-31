import type { Setting } from '../content/types'
import { StatusTag } from './ui'

/** One tile per setting, two to a row, with the value large enough to read at arm's length. */
export const SettingsCard = ({ settings }: { settings: Setting[] }) => (
  <dl className="tiles">
    {settings.map((s) => (
      <div className="tile" key={s.label}>
        <dt>{s.label}</dt>
        <dd><strong>{s.value}</strong>{s.note && <p>{s.note}</p>}{s.source && <small>{s.source}</small>}<StatusTag status={s.status} /></dd>
      </div>
    ))}
  </dl>
)
