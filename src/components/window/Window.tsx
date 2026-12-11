import { useLayoutEffect, useRef } from "react";

import type { Component } from "../../types";

import { Frame, Text, View } from "..";
import Titlebar from "./Titlebar";

export default function Window({
  id,
  title,
  position,
  size,
  minimumSize,
  order,
  children,
  onFocus,
  onInitialLayout,
  onDimensionsChange,
}: Component<
  {
    id: string;
    title: string;
    position?: { x: number; y: number };
    size?: { width?: number; height?: number };
    minimumSize?: { width?: number; height?: number };
    order: number;
    onFocus?: (id: string) => void;
    onInitialLayout?: (id: string, element: HTMLElement, initialSize: { width: number; height: number }) => void;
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
    deltaWidth: number | undefined = 0,
    deltaHeight: number | undefined = 0,
  ) => {
    if (windowElementRef.current && initialWindowRectRef.current && windowElementRef.current.parentElement) {
      const updatedWidth = initialWindowRectRef.current.width + deltaWidth;
      const updatedHeight = initialWindowRectRef.current.height + deltaHeight;

      if (minimumSize?.width && updatedWidth >= minimumSize.width) {
        windowElementRef.current.style.left = `${initialWindowRectRef.current.left + deltaLeft}px`;
      }

      if (minimumSize?.height && updatedHeight >= minimumSize.height) {
        windowElementRef.current.style.top = `${initialWindowRectRef.current.top + deltaTop - windowElementRef.current.parentElement.offsetTop}px`;
      }

      if (minimumSize?.width && updatedWidth >= minimumSize.width) {
        windowElementRef.current.style.width = `${initialWindowRectRef.current.width + deltaWidth}px`;
      }

      if (minimumSize?.height && updatedHeight >= minimumSize.height) {
        windowElementRef.current.style.height = `${initialWindowRectRef.current.height + deltaHeight}px`;
      }
    }
  };

  const handleDiemensionsChangeEnd = () => {
    if (windowElementRef.current && initialWindowRectRef.current && windowElementRef.current.parentElement) {
      const windowRect = windowElementRef.current.getBoundingClientRect();

      onDimensionsChange?.(
        id,
        {
          x: Math.ceil(windowRect.left),
          y: Math.ceil(windowRect.top) - windowElementRef.current.parentElement.offsetTop,
        },
        { width: Math.ceil(windowRect.width), height: Math.ceil(windowRect.height) },
      );
    }
  };

  //

  useLayoutEffect(() => {
    if (windowElementRef.current) {
      const windowRect = windowElementRef.current.getBoundingClientRect();

      onInitialLayout?.(id, windowElementRef.current, {
        width: Math.ceil(windowRect.width),
        height: Math.ceil(windowRect.height),
      });
    }
  }, [id, onInitialLayout, size?.width, size?.height]);

  //

  const windowStyle = {
    left: position?.x,
    top: position?.y,
    width: minimumSize?.width,
    height: minimumSize?.height,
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
