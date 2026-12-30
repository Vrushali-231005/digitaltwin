import ChillerPlant3D from './components/ChillerPlant3D';

export default function App() {
  return (
    <div className="w-screen h-screen bg-slate-950">
      {/*
        Dev with live data:
          <ChillerPlant3D wsUrl="ws://localhost:8765" />

        Production Camex:
          <ChillerPlant3D wsUrl={`ws://${window.location.hostname}:8765`} />
      */}
      <ChillerPlant3D />
    </div>
  );
}