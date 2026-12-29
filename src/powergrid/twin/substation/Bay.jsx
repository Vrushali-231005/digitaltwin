import Isolator from './Isolator'
import { CT, PT } from './InstrumentTransformer'
import Breaker from './Breaker'
import Arrester from './Arrester'
import Clickable from '../Clickable'

// One switchyard bay: the string of isolator - CT - breaker - PT - arrester
// equipment between the two busbar rows, each piece individually clickable.
export default function Bay({ index, x, z0, z1, name }) {
  const zs = [0.08, 0.31, 0.54, 0.77, 0.98].map((f) => z0 + (z1 - z0) * f)

  return (
    <group>
      <Clickable id={`isolator-bay${index}`} catalogId="isolator" label={`Isolator — ${name}`}>
        <Isolator position={[x, 0, zs[0]]} />
      </Clickable>
      <Clickable id={`ct-bay${index}`} catalogId="current-transformer" label={`CT — ${name}`}>
        <CT position={[x, 0, zs[1]]} />
      </Clickable>
      <Clickable id={`breaker-bay${index}`} catalogId="circuit-breaker" label={`Circuit Breaker — ${name}`}>
        <Breaker position={[x, 0, zs[2]]} />
      </Clickable>
      <Clickable id={`pt-bay${index}`} catalogId="potential-transformer" label={`PT — ${name}`}>
        <PT position={[x, 0, zs[3]]} />
      </Clickable>
      <Clickable id={`arrester-bay${index}`} catalogId="lightning-arrester" label={`Arrester — ${name}`}>
        <Arrester position={[x, 0, zs[4]]} />
      </Clickable>
    </group>
  )
}
