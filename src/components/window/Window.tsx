import { useLayoutEffect, useRef } from "react";

import type { Component } from "../../types";

import { Frame, Text, View } from "..";

export default function Window({
  id,
  position,
  order,
  children,
  onFocus,
  onLayout,
  onUpdate,
}: Component<
  {
    id: string;
    position: { x: number; y: number };
    order: number;
    onFocus?: (id: string) => void;
    onLayout?: (id: string, element: HTMLElement) => void;
    onUpdate?: (id: string, position: { x: number; y: number }) => void;
  },
  typeof View<"div">
>) {
  const initialMoveEventRef = useRef<{ x: number; y: number } | null>(null);
  const windowElementRef = useRef<HTMLDivElement>(null);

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

      onUpdate?.(id, {
        x: windowElementRef.current.offsetLeft,
        y: windowElementRef.current.offsetTop,
      });

      windowElementRef.current.style.willChange = "";
    }
  };

  const handleWindowFocus = () => {
    onFocus?.(id);
  };

  useLayoutEffect(() => {
    if (windowElementRef.current) {
      onLayout?.(id, windowElementRef.current);
    }
  }, [id, onLayout]);

  return (
    <View
      absolute
      shadow
      rounded
      id="window"
      fillColor="$content"
      ref={windowElementRef}
      style={{
        left: position?.x,
        top: position?.y,
        zIndex: order,
        minHeight: 32,
      }}
      onPointerDown={handleWindowFocus}
    >
      <Frame absolute style={{ inset: -12 }} onUpdate={(x: number, y: number) => console.log(x, y)} />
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
          Window
        </Text>
      </View>
      <View id="window" style={{ zIndex: 0 }}>
        <View style={{ zIndex: -1 }}>{children}</View>
      </View>
    </View>
  );
}
