import { Loader } from '@react-three/drei'
import Scene from './twin/Scene'
import HUD from './ui/HUD'
import InfoPanel from './ui/InfoPanel'

function App() {
  return (
    <div className="h-screen w-screen bg-black">
      <Scene />
      <HUD />
      <InfoPanel />
      <Loader
        containerStyles={{ background: 'rgba(0,0,0,0.85)' }}
        barStyles={{ background: 'linear-gradient(90deg,#fbbf24,#ea580c)' }}
        dataStyles={{ color: 'white', fontSize: '12px' }}
      />
    </div>
  )
}

export default App
