import { useRef } from "react";

import type { Component } from "../../types";

import { View } from "..";

import styles from "./Frame.module.css";

export default function Frame({
  onResizeStart,
  onResizeUpdate,
  ...props
}: Component<
  {
    onResizeStart: () => void;
    onResizeUpdate: (deltaX: number, deltaY: number, deltaWidth: number, deltaHeight: number) => void;
  },
  typeof View<"div">
>) {
  const initialEventRef = useRef<{ x: number; y: number } | null>(null);

  const handleLayout = (element: HTMLElement) => {
    // console.log(">>>", element);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);

    if (event.currentTarget) {
      initialEventRef.current = {
        x: event.clientX,
        y: event.clientY,
      };
    }

    onResizeStart();
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (initialEventRef.current) {
      const state = event.currentTarget.id.split("-");

      const deltaTop = state[0] === "top" ? event.clientY - initialEventRef.current.y : 0;
      const deltaLeft = state[1] === "left" ? event.clientX - initialEventRef.current.x : 0;
      const deltaHeight =
        state[0] === "bottom"
          ? event.clientY - initialEventRef.current.y
          : state[0] === "top"
            ? initialEventRef.current.y - event.clientY
            : 0;
      const deltaWidth =
        state[1] === "right"
          ? event.clientX - initialEventRef.current.x
          : state[1] === "left"
            ? initialEventRef.current.x - event.clientX
            : 0;

      onResizeUpdate(deltaLeft, deltaTop, deltaWidth, deltaHeight);
    }
  };

  const handlePointerUp = () => {
    initialEventRef.current = null;
  };

  const events = {
    onLayout: handleLayout,
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
  };

  return (
    <View className={styles.Frame} {...props}>
      <View absolute border id="top-left" className={styles.topLeft} {...events} />
      <View absolute border id="top-right" className={styles.topRight} {...events} />
      <View absolute border id="bottom-left" className={styles.bottomLeft} {...events} />
      <View absolute border id="bottom-right" className={styles.bottomRight} {...events} />
    </View>
  );
}
