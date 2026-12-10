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
  const initialMoveEventRef = useRef<{ x: number; y: number } | null>(null);

  const windowElementRef = useRef<HTMLDivElement>(null);

  //

  const handleTitlebarPointerDown = (event: React.PointerEvent) => {
    event.currentTarget.setPointerCapture(event.pointerId);

    if (windowElementRef.current) {
      initialMoveEventRef.current = {
        x: event.clientX - windowElementRef.current.offsetLeft,
        y: event.clientY - windowElementRef.current.offsetTop,
      };

      windowElementRef.current.style.willChange = "left, top";
    }
  };

  const handleTitlebarPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (windowElementRef.current && initialMoveEventRef.current) {
      windowElementRef.current.style.left = `${event.clientX - initialMoveEventRef.current.x}px`;
      windowElementRef.current.style.top = `${event.clientY - initialMoveEventRef.current.y}px`;
    }
  };

  const handleTitlebarPointerUp = () => {
    if (windowElementRef.current && initialMoveEventRef.current) {
      initialMoveEventRef.current = null;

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

      windowElementRef.current.style.willChange = "";
    }
  };

  const handleWindowFocus = () => {
    onFocus?.(id);
  };

  const handleFrameResizeStart = () => {
    if (windowElementRef.current) {
      initialWindowRectRef.current = windowElementRef.current.getBoundingClientRect();
    }
  };

  const handleFrameResizeUpdate = (deltaLeft: number, deltaTop: number, deltaWidth: number, deltaHeight: number) => {
    if (windowElementRef.current && initialWindowRectRef.current) {
      windowElementRef.current.style.left = `${initialWindowRectRef.current.left + deltaLeft}px`;
      windowElementRef.current.style.top = `${initialWindowRectRef.current.top + deltaTop}px`;
      windowElementRef.current.style.width = `${initialWindowRectRef.current.width + deltaWidth}px`;
      windowElementRef.current.style.height = `${initialWindowRectRef.current.height + deltaHeight}px`;
    }
  };

  const handleFrameResizeEnd = () => {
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
      shadow
      rounded
      id="window"
      fillColor="$content"
      ref={windowElementRef}
      style={windowStyle}
      onPointerDown={handleWindowFocus}
    >
      <Frame
        absolute
        onResizeStart={handleFrameResizeStart}
        onResizeUpdate={handleFrameResizeUpdate}
        onResizeEnd={handleFrameResizeEnd}
      />
      <View
        horizontal
        border="bottom"
        fillColor="$gutter"
        rounded="top"
        align="middle center"
        style={{
          minHeight: 32,
        }}
        onPointerDown={handleTitlebarPointerDown}
        onPointerMove={handleTitlebarPointerMove}
        onPointerUp={handleTitlebarPointerUp}
      >
        <Text light fontWeight="700">
          {title}
        </Text>
      </View>
      <View flex id="window" style={{ zIndex: 0 }}>
        <View flex style={{ zIndex: -1 }}>
          {children}
        </View>
      </View>
    </View>
  );
}
