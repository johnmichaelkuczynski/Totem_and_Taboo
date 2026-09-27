import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent, KeyboardEvent as ReactKeyboardEvent } from "react";

type Axis = "width" | "height";

export function usePanelResize(initial: number, min: number, max: (value: number) => number, axis: Axis, direction = 1) {
  const [size, setSize] = useState(initial);
  const drag = useRef<{ coordinate: number; size: number; selection: string } | null>(null);
  const maxRef = useRef(max);
  maxRef.current = max;

  useEffect(() => {
    return () => {
      if (drag.current) document.body.style.userSelect = drag.current.selection;
    };
  }, []);

  const clamp = (value: number) => Math.max(min, Math.min(value, maxRef.current(value)));
  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      coordinate: axis === "width" ? event.clientX : event.clientY,
      size,
      selection: document.body.style.userSelect,
    };
    document.body.style.userSelect = "none";
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!drag.current) return;
    const coordinate = axis === "width" ? event.clientX : event.clientY;
    setSize(clamp(drag.current.size + direction * (coordinate - drag.current.coordinate)));
  };
  const onPointerEnd = (event: ReactPointerEvent<HTMLElement>) => {
    if (!drag.current) return;
    document.body.style.userSelect = drag.current.selection;
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };
  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    const delta = axis === "width"
      ? event.key === "ArrowLeft" ? -16 : event.key === "ArrowRight" ? 16 : 0
      : event.key === "ArrowUp" ? -16 : event.key === "ArrowDown" ? 16 : 0;
    if (delta) {
      event.preventDefault();
      setSize(current => clamp(current + direction * delta));
    }
  };

  return { size, onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd, onKeyDown };
}