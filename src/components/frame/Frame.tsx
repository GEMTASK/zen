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
      const deltaWidth = state[1] !== "center" ? event.clientX - initialEventRef.current.x : 0;

      onResizeUpdate(deltaLeft, deltaTop, deltaWidth * (state[1] === "left" ? -1 : 1), deltaHeight);
    }
  };

  const handlePointerUp = () => {
    initialEventRef.current = null;
  };

  const handleEvents = {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
  };

  return (
    <View className={styles.Frame} {...props}>
      <View absolute id="top-left" className={styles.topLeft} {...handleEvents} />
      <View absolute id="top-right" className={styles.topRight} {...handleEvents} />
      <View absolute id="middle-right" className={styles.centerRight} {...handleEvents} />
      <View absolute id="bottom-right" className={styles.bottomRight} {...handleEvents} />
      <View absolute id="bottom-center" className={styles.bottomCenter} {...handleEvents} />
      <View absolute id="bottom-left" className={styles.bottomLeft} {...handleEvents} />
    </View>
  );
}
