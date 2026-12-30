
import { useCallback, useEffect, useState } from 'react';
import Scene3D from './Scene3D';
import EquipmentPanel from './EquipmentPanel';
import ControlBar from './ControlBar';
import FlowControls from './FlowControls';
import Legend from './Legend';
import { useChillerStore } from '../../hooks/useChillerStore';

const MOBILE_QUERY = '(max-width: 767px)';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return isMobile;
}

function LoadingScreen() {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-slate-50">
      <div className="mb-4 h-14 w-14 animate-spin rounded-full border-4 border-sky-200 border-t-sky-600" />
      <p className="text-sm font-semibold tracking-wide text-slate-700">
        Loading Factory Chiller Plant...
      </p>
      <p className="mt-1 text-xs text-slate-500">
        Preparing large-scale industrial plant scene
      </p>
    </div>
  );
}

function HoverTooltip({ hoveredId, selectedId, sidebarCollapsed }) {
  if (!hoveredId || selectedId) return null;

  return (
    <div
      className={`pointer-events-none absolute bottom-24 z-30 rounded-xl border border-slate-300 bg-white/95 px-3 py-2 shadow-xl backdrop-blur transition-all duration-300 ${sidebarCollapsed ? 'left-24' : 'left-[22rem]'
        }`}
    >
      <p className="text-[11px] font-mono font-semibold tracking-wide text-sky-700">
        {hoveredId}
      </p>
    </div>
  );
}

function TopProjectHeader() {
  return (
    <div className="absolute inset-x-0 top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[58px] w-full max-w-[1900px] items-center justify-between gap-4 px-6">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-sky-600">
            CAMEX Water Chiller Plant 3D Twin
          </p>
        </div>
      </div>
    </div>
  );
}

function SidebarStatCard({ label, value, suffix, accent }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <div className="flex items-end gap-1">
        <span className={`text-2xl font-bold ${accent}`}>{value}</span>
        {suffix ? <span className="pb-1 text-xs font-semibold text-slate-400">{suffix}</span> : null}
      </div>
      <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
    </div>
  );
}

function PlantSidebar({
  collapsed,
  setCollapsed,
  stats,
  flowMode,
  setFlowMode,
  activeFlowStep,
  setActiveFlowStep,
}) {
  return (
    <div
      className={`absolute left-4 top-[74px] bottom-6 z-30 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/96 shadow-2xl backdrop-blur transition-all duration-300 ${collapsed ? 'w-[76px]' : 'w-[336px]'
        }`}
    >
      <div className="flex items-center justify-between border-b border-slate-200 px-3 py-3">
        <div className="min-w-0">
          {!collapsed ? (
            <>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-600">
                Plant Sidebar
              </p>
              <h2 className="mt-1 truncate text-sm font-bold text-slate-800">
                Overview & Guided Flow
              </h2>
            </>
          ) : (
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-sky-600">
              Panel
            </p>
          )}
        </div>

        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          {collapsed ? 'Open' : 'Collapse'}
        </button>
      </div>

      {collapsed ? (
        <div className="flex flex-1 flex-col items-center gap-3 px-2 py-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-lg font-bold text-sky-700 ring-1 ring-sky-100">
            {stats?.chillersOnline ?? 0}
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-lg font-bold text-cyan-700 ring-1 ring-cyan-100">
            {stats?.coolingTowersOnline ?? 0}
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-lg font-bold text-violet-700 ring-1 ring-violet-100">
            {stats?.pumpsRunning ?? 0}
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-sm font-bold text-emerald-700 ring-1 ring-emerald-100">
            {stats?.coolingCapacity ?? 0}
          </div>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="grid grid-cols-2 gap-3 border-b border-slate-200 px-4 py-4">
            <SidebarStatCard
              label="Chillers Online"
              value={stats?.chillersOnline ?? 0}
              suffix="/3"
              accent="text-sky-700"
            />
            <SidebarStatCard
              label="Cooling Towers"
              value={stats?.coolingTowersOnline ?? 0}
              suffix="/3"
              accent="text-cyan-700"
            />
            <SidebarStatCard
              label="Pumps Running"
              value={stats?.pumpsRunning ?? 0}
              suffix="/10"
              accent="text-violet-700"
            />
            <SidebarStatCard
              label="Cooling Capacity"
              value={stats?.coolingCapacity ?? 0}
              suffix="ton"
              accent="text-emerald-700"
            />
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
            <FlowControls
              flowMode={flowMode}
              setFlowMode={setFlowMode}
              activeFlowStep={activeFlowStep}
              setActiveFlowStep={setActiveFlowStep}
              embedded={true}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function ChillerPlant3D() {
  const store = useChillerStore();
  const isMobile = useIsMobile();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const handleReady = useCallback(() => setSceneReady(true), []);

  // Space the camera leaves free for the sidebar (none on phones).
  const leftInset = isMobile ? 0 : sidebarCollapsed ? 92 : 352;

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-100 select-none">
      {!isMobile && <TopProjectHeader />}

      <div className="absolute inset-0 md:pt-[58px]">
        <Scene3D
          equipment={store.equipment}
          selectedId={store.selectedId}
          hoveredId={store.hoveredId}
          showPipes={store.showPipes}
          showLabels={isMobile ? false : store.showLabels}
          showFlow={store.showFlow}
          viewMode={store.viewMode}
          viewRequest={store.viewRequest}
          flowMode={store.flowMode}
          activeFlowStep={store.activeFlowStep}
          leftInset={leftInset}
          onSelect={store.setSelectedId}
          onHover={store.setHoveredId}
          onReady={handleReady}
        />
        {!sceneReady && <LoadingScreen />}

        {!isMobile && (
          <>
            <PlantSidebar
              collapsed={sidebarCollapsed}
              setCollapsed={setSidebarCollapsed}
              stats={store.stats}
              flowMode={store.flowMode}
              setFlowMode={store.setFlowMode}
              activeFlowStep={store.activeFlowStep}
              setActiveFlowStep={store.setActiveFlowStep}
            />

            <HoverTooltip
              hoveredId={store.hoveredId}
              selectedId={store.selectedId}
              sidebarCollapsed={sidebarCollapsed}
            />

            <ControlBar
              viewMode={store.viewMode}
              setViewMode={store.setViewMode}
              showPipes={store.showPipes}
              setShowPipes={store.setShowPipes}
              showLabels={store.showLabels}
              setShowLabels={store.setShowLabels}
              showFlow={store.showFlow}
              setShowFlow={store.setShowFlow}
              flowMode={store.flowMode}
              setFlowMode={store.setFlowMode}
              leftInset={leftInset}
            />

            <Legend />

          </>
        )}

        {/* Details card: kept inside the frame (below the header on desktop,
            bottom sheet on phones) */}
        {(!isMobile || store.selected) && (
          <div
            data-mobile-keep
            className={
              store.selected
                ? `absolute z-40 overflow-hidden rounded-2xl bg-white shadow-2xl [&>*]:!absolute [&>*]:!inset-0 [&>*]:!w-full [&>*]:!max-w-full [&>*]:!h-full [&>*]:!max-h-full [&>*]:!m-0 [&>*]:!transform-none [&>*]:!overflow-y-auto ${isMobile ? 'inset-x-0 bottom-0 h-[42%]' : 'right-4 top-[74px] bottom-16 w-[360px]'
                }`
                : 'contents'
            }
          >
            <EquipmentPanel
              equipment={store.selected}
              onClose={() => store.setSelectedId(null)}
              onToggleStatus={store.toggleStatus}
              flowMode={store.flowMode}
              activeFlowStep={store.activeFlowStep}
            />
          </div>
        )}
      </div>
    </div>
  );
}