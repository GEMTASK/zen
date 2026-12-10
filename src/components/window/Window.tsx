import { useLayoutEffect, useRef } from "react";

import type { Component } from "../../types";

import { Frame, Text, View } from "..";
import Titlebar from "./Titlebar";

export default function Window({
  id,
  title,
  position,
  size,
  order,
  children,
  onFocus,
  onFirstLayout,
  onDimensionsChange,
}: Component<
  {
    id: string;
    title: string;
    position?: { x: number; y: number };
    size?: { width?: number; height?: number };
    order: number;
    onFocus?: (id: string) => void;
    onFirstLayout?: (id: string, element: HTMLElement) => void;
    onDimensionsChange?: (
      id: string,
      position: { x: number; y: number },
      size: { width: number; height: number },
    ) => void;
  },
  typeof View<"div">
>) {
  const initialWindowRectRef = useRef<DOMRect | null>(null);
  const windowElementRef = useRef<HTMLDivElement>(null);

  //

  const handleWindowFocus = () => {
    onFocus?.(id);
  };

  const handleDimensionsChangeBegin = () => {
    if (windowElementRef.current) {
      initialWindowRectRef.current = windowElementRef.current.getBoundingClientRect();
    }
  };

  const handleDimensionsChangeUpdate = (
    deltaLeft: number,
    deltaTop: number,
    deltaWidth?: number,
    deltaHeight?: number,
  ) => {
    if (windowElementRef.current && initialWindowRectRef.current && windowElementRef.current.parentElement) {
      windowElementRef.current.style.left = `${initialWindowRectRef.current.left + deltaLeft}px`;
      windowElementRef.current.style.top = `${initialWindowRectRef.current.top + deltaTop - windowElementRef.current.parentElement.offsetTop}px`;

      if (deltaWidth !== undefined && deltaHeight !== undefined) {
        windowElementRef.current.style.width = `${initialWindowRectRef.current.width + deltaWidth}px`;
        windowElementRef.current.style.height = `${initialWindowRectRef.current.height + deltaHeight}px`;
      }
    }
  };

  const handleDiemensionsChangeEnd = () => {
    if (windowElementRef.current && initialWindowRectRef.current) {
      onDimensionsChange?.(
        id,
        {
          x: windowElementRef.current.offsetLeft,
          y: windowElementRef.current.offsetTop,
        },
        {
          width: windowElementRef.current.offsetWidth,
          height: windowElementRef.current.offsetHeight,
        },
      );
    }
  };

  //

  useLayoutEffect(() => {
    if (windowElementRef.current) {
      onFirstLayout?.(id, windowElementRef.current);
    }
  }, [id, onFirstLayout]);

  //

  const windowStyle = {
    left: position?.x,
    top: position?.y,
    width: size?.width,
    height: size?.height,
    zIndex: order,
    minHeight: 32,
  };

  return (
    <View
      absolute
      rounded
      id="window"
      shadow="heavy"
      fillColor="$content"
      ref={windowElementRef}
      style={windowStyle}
      onPointerDown={handleWindowFocus}
    >
      <Frame
        absolute
        onResizeBegin={handleDimensionsChangeBegin}
        onResizeUpdate={handleDimensionsChangeUpdate}
        onResizeEnd={handleDiemensionsChangeEnd}
      />
      <Titlebar
        onMoveBegin={handleDimensionsChangeBegin}
        onMoveUpdate={handleDimensionsChangeUpdate}
        onMoveEnd={handleDiemensionsChangeEnd}
      >
        {title}
      </Titlebar>
      <View flex id="window" style={{ zIndex: 0 }}>
        <View flex rounded="bottom" style={{ zIndex: -1, overflow: "clip" }}>
          {children}
        </View>
      </View>
    </View>
  );
}
