import { useRef, useEffect, useMemo, useState } from "react";
import { createPlantScene } from "./scene/createPlantScene";
import { FLOW_STEPS, STATUS, VIEW_PRESETS } from "./scene/config";

export default function Scene3D({
  equipment,
  selectedId,
  hoveredId,
  onSelect,
  onHover,
  viewMode,
  viewRequest,
  flowMode,
  activeFlowStep,
  showPipes,
  showLabels,
  showFlow,
  leftInset = 0,
  onReady,
}) {
  const mountRef = useRef(null);
  const [plant, setPlant] = useState(null);
  const callbacks = useRef({});

  useEffect(() => {
    callbacks.current = { onSelect, onHover, onReady };
  }, [onSelect, onHover, onReady]);

  useEffect(() => {
    const scene = createPlantScene(mountRef.current, {
      onSelect: (id) => callbacks.current.onSelect?.(id),
      onHover: (id) => callbacks.current.onHover?.(id),
      onReady: () => callbacks.current.onReady?.(),
    });
    // The WebGL scene is an external system: expose it to the sync effects below.
    setPlant(scene);
    return () => scene.dispose();
  }, []);

  const statuses = useMemo(
    () => new Map(equipment.map((e) => [e.id, e.status ?? STATUS.WORKING])),
    [equipment],
  );

  useEffect(() => {
    plant?.setState({ statuses, selectedId, hoveredId, showFlow, flowStep: flowMode ? FLOW_STEPS[activeFlowStep] : null });
  }, [plant, statuses, selectedId, hoveredId, showFlow, flowMode, activeFlowStep]);

  useEffect(() => {
    plant?.setVisibility({ pipes: showPipes, labels: showLabels });
  }, [plant, showPipes, showLabels]);

  useEffect(() => {
    plant?.setLeftInset(leftInset);
  }, [plant, leftInset]);

  useEffect(() => {
    const step = flowMode ? FLOW_STEPS[activeFlowStep] : null;
    plant?.flyTo(step ? step.camera : VIEW_PRESETS[viewMode] ?? VIEW_PRESETS.iso);
  }, [plant, viewMode, viewRequest, flowMode, activeFlowStep]);

  return (
    <div
      ref={mountRef}
      className="h-full w-full"
      style={{ cursor: hoveredId ? "pointer" : "grab" }}
    />
  );
}
