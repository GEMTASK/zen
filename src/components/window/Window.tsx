import { useEffectEvent, useLayoutEffect, useRef } from "react";

import type { Component } from "../../types";

import { View } from "..";

import Titlebar from "./components/titlebar";
import Frame from "./components/frame";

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
  onRequestClose,
}: Component<
  {
    id: string;
    title: string;
    position?: { x: number; y: number };
    size?: { width?: number; height?: number };
    minimumSize?: { width?: number; height?: number };
    order: number;
    onFocus?: (id: string) => void;
    onInitialLayout?: (
      id: string,
      initialSize: { width: number; height: number },
      minimumSize: { width: number; height: number },
    ) => void;
    onDimensionsChange?: (
      id: string,
      position: { x: number; y: number },
      size: { width: number; height: number },
    ) => void;
    onRequestClose?: (id: string) => void;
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
      windowElementRef.current.style.willChange = "left, top, width, height";

      initialWindowRectRef.current = windowElementRef.current.getBoundingClientRect();
    }
  };

  const handlePositionChangeUpdate = (deltaLeft: number, deltaTop: number) => {
    if (windowElementRef.current && initialWindowRectRef.current && windowElementRef.current.parentElement) {
      windowElementRef.current.style.left = `${initialWindowRectRef.current.left + deltaLeft}px`;
      windowElementRef.current.style.top = `${initialWindowRectRef.current.top + deltaTop - windowElementRef.current.parentElement.offsetTop}px`;
    }
  };

  const handleDimensionsChangeUpdate = (
    deltaLeft: number,
    deltaTop: number,
    deltaWidth: number = 0,
    deltaHeight: number = 0,
  ) => {
    if (windowElementRef.current && initialWindowRectRef.current && windowElementRef.current.parentElement) {
      windowElementRef.current.style.left = `${Math.min(initialWindowRectRef.current.width - (minimumSize?.width ?? 0) + initialWindowRectRef.current.left, initialWindowRectRef.current.left + deltaLeft)}px`;
      windowElementRef.current.style.top = `${Math.min(initialWindowRectRef.current.height - (minimumSize?.height ?? 0) + initialWindowRectRef.current.top - windowElementRef.current.parentElement.offsetTop, initialWindowRectRef.current.top + deltaTop - windowElementRef.current.parentElement.offsetTop)}px`;
      windowElementRef.current.style.width = `${Math.max(minimumSize?.width ?? 0, initialWindowRectRef.current.width + deltaWidth)}px`;
      windowElementRef.current.style.height = `${Math.max(minimumSize?.height ?? 0, initialWindowRectRef.current.height + deltaHeight)}px`;
    }
  };

  const handleDiemensionsChangeEnd = () => {
    if (windowElementRef.current && initialWindowRectRef.current && windowElementRef.current.parentElement) {
      const windowRect = windowElementRef.current.getBoundingClientRect();

      windowElementRef.current.style.willChange = "";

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

  const handleCloseButtonClick = () => {
    onRequestClose?.(id);
  };

  //

  const onMount = useEffectEvent(() => {
    if (windowElementRef.current) {
      const minimumWindowRect = windowElementRef.current.getBoundingClientRect();

      windowElementRef.current.style.width = `${size?.width ?? Math.ceil(minimumWindowRect.width)}px`;
      windowElementRef.current.style.height = `${size?.height ?? Math.ceil(minimumWindowRect.height)}px`;

      const initialWindowRect = windowElementRef.current.getBoundingClientRect();

      onInitialLayout?.(
        id,
        {
          width: Math.ceil(size?.width ?? initialWindowRect.width),
          height: Math.ceil(size?.height ?? initialWindowRect.height),
        },
        {
          width: Math.ceil(Math.min(size?.width ?? Infinity, minimumWindowRect.width)),
          height: Math.ceil(Math.min(size?.height ?? Infinity, minimumWindowRect.height)),
        },
      );
    }
  });

  useLayoutEffect(() => {
    console.log("Window useLayoutEffect()");

    onMount();
  }, []);

  useLayoutEffect(() => {
    if (windowElementRef.current) {
      windowElementRef.current.style.width = `${size?.width}px`;
      windowElementRef.current.style.height = `${size?.height}px`;
    }
  }, [size?.width, size?.height]);

  //

  const windowStyle = {
    left: position?.x,
    top: position?.y,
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
        onMoveUpdate={handlePositionChangeUpdate}
        onMoveEnd={handleDiemensionsChangeEnd}
        onCloseButtonClick={handleCloseButtonClick}
      >
        {title}
      </Titlebar>
      <View flex id="window" style={{ zIndex: 0, minHeight: 0 }}>
        <View flex rounded="bottom" style={{ zIndex: -1, overflow: "clip", minHeight: 0 }}>
          {children}
        </View>
      </View>
    </View>
  );
}
