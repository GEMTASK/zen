import { useRef } from "react";

import type { Component } from "../../../../types";

import { Text, View } from "../../..";

export default function Titlebar({
  children,
  onMoveBegin,
  onMoveUpdate,
  onMoveEnd,
  ...props
}: Component<
  {
    onMoveBegin: () => void;
    onMoveUpdate: (deltaX: number, deltaY: number) => void;
    onMoveEnd: () => void;
  },
  typeof View<"div">
>) {
  const initialEventRef = useRef<{ clientX: number; clientY: number } | null>(null);

  const handleTitlebarPointerDown = (event: React.PointerEvent) => {
    event.currentTarget.setPointerCapture(event.pointerId);

    initialEventRef.current = {
      clientX: event.clientX,
      clientY: event.clientY,
    };

    onMoveBegin();
  };

  const handleTitlebarPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (initialEventRef.current) {
      onMoveUpdate(event.clientX - initialEventRef.current.clientX, event.clientY - initialEventRef.current.clientY);
    }
  };

  const handleTitlebarPointerUp = () => {
    initialEventRef.current = null;

    onMoveEnd();
  };

  return (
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
      {...props}
    >
      <Text light fontWeight="700">
        {children}
      </Text>
    </View>
  );
}
