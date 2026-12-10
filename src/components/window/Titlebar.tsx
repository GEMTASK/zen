import { useRef } from "react";

import { Text, View } from "..";
import type { Component } from "../../types";

export default function Titlebar({
  title,
  onMoveUpdate,
}: Component<
  {
    title: string;
    onMoveUpdate: (deltaX: number, deltaY: number) => void;
  },
  typeof View<"div">
>) {
  const initialWindowRectRef = useRef<DOMRect | null>(null);
  const initialEventRef = useRef<{ clientX: number; clientY: number } | null>(null);

  const windowElementRef = useRef<HTMLDivElement>(null);

  const handleTitlebarPointerDown = (event: React.PointerEvent) => {
    event.currentTarget.setPointerCapture(event.pointerId);

    if (windowElementRef.current) {
      initialEventRef.current = {
        clientX: event.clientX,
        clientY: event.clientY,
      };

      windowElementRef.current.style.willChange = "left, top";
    }
  };

  const handleTitlebarPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (initialEventRef.current) {
      onMoveUpdate(event.clientX - initialEventRef.current.clientX, event.clientY - initialEventRef.current.clientY);
    }
  };

  const handleTitlebarPointerUp = () => {
    if (windowElementRef.current && initialEventRef.current) {
      initialEventRef.current = null;

      // onUpdate?.(id, {
      //   x: windowElementRef.current.offsetLeft,
      //   y: windowElementRef.current.offsetTop,
      // });

      windowElementRef.current.style.willChange = "";
    }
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
    >
      <Text light fontWeight="700">
        Window
      </Text>
    </View>
  );
}
