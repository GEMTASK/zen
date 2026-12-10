import { useRef } from "react";

import type { Component } from "../../types";

import { View } from "..";

import styles from "./Frame.module.css";

export default function Frame({
  onResizeStart,
  onResizeUpdate,
  onResizeEnd,
  ...props
}: Component<
  {
    onResizeStart: () => void;
    onResizeUpdate: (deltaX: number, deltaY: number, deltaWidth: number, deltaHeight: number) => void;
    onResizeEnd: () => void;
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
      const resizeState = event.currentTarget.id.split("-");

      const deltaLeft = resizeState[1] === "left" ? event.clientX - initialEventRef.current.x : 0;
      const deltaTop = resizeState[0] === "top" ? event.clientY - initialEventRef.current.y : 0;
      const deltaWidth = resizeState[1] !== "center" ? event.clientX - initialEventRef.current.x : 0;
      const deltaHeight = resizeState[0] !== "middle" ? event.clientY - initialEventRef.current.y : 0;

      onResizeUpdate(
        deltaLeft,
        deltaTop,
        deltaWidth * (resizeState[1] === "left" ? -1 : 1),
        deltaHeight * (resizeState[0] === "top" ? -1 : 1),
      );
    }
  };

  const handlePointerUp = () => {
    initialEventRef.current = null;

    onResizeEnd();
  };

  const handleEvents = {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
  };

  return (
    <View className={styles.Frame} {...props}>
      <View absolute id="top-left" className={styles.topLeft} {...handleEvents} />
      <View absolute id="top-center" className={styles.topCenter} {...handleEvents} />
      <View absolute id="top-right" className={styles.topRight} {...handleEvents} />
      <View absolute id="middle-right" className={styles.centerRight} {...handleEvents} />
      <View absolute id="bottom-right" className={styles.bottomRight} {...handleEvents} />
      <View absolute id="bottom-center" className={styles.bottomCenter} {...handleEvents} />
      <View absolute id="bottom-left" className={styles.bottomLeft} {...handleEvents} />
      <View absolute id="middle-left" className={styles.middleLeft} {...handleEvents} />
    </View>
  );
}
