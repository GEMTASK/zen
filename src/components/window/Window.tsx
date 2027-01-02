import { useEffectEvent, useLayoutEffect, useRef } from "react";

import type { Component } from "../../types";

import { View } from "..";

import Titlebar from "./components/titlebar";
import Frame from "./components/frame";

import styles from "./Window.module.css";

export default function Window({
  id,
  title,
  position,
  size,
  minimumSize,
  order,
  minimized,
  children,
  onFocus,
  onInitialLayout,
  onDimensionsChange,
  onRequestClose,
  onRequestMinimize,
}: Component<
  {
    id: string;
    title: string;
    position?: { x: number; y: number };
    size?: { width?: number; height?: number };
    minimumSize?: { width?: number; height?: number };
    order: number;
    minimized: boolean;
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
    onRequestMinimize?: (id: string) => void;
  },
  typeof View<"div">
>) {
  const initialWindowRectRef = useRef<DOMRect | null>(null);
  const windowElementRef = useRef<HTMLDivElement>(null);

  //

  const handleWindowFocus = () => {
    onFocus?.(id);
  };

  const handlePositionChangeUpdate = (deltaLeft: number, deltaTop: number) => {
    if (windowElementRef.current && initialWindowRectRef.current && windowElementRef.current.parentElement) {
      const parentTop = windowElementRef.current.parentElement.offsetTop;

      windowElementRef.current.style.left = `${initialWindowRectRef.current.left + deltaLeft}px`;
      windowElementRef.current.style.top = `${initialWindowRectRef.current.top + deltaTop - parentTop}px`;
    }
  };

  const handleResizeChangeBegin = () => {
    if (windowElementRef.current) {
      windowElementRef.current.style.willChange = "left, top, width, height";

      initialWindowRectRef.current = windowElementRef.current.getBoundingClientRect();
    }
  };

  const handleResizeChangeUpdate = (deltaLeft: number, deltaTop: number, deltaWidth: number, deltaHeight: number) => {
    if (windowElementRef.current && initialWindowRectRef.current && windowElementRef.current.parentElement) {
      const parentTop = windowElementRef.current.parentElement.offsetTop;

      const initialWidth = initialWindowRectRef.current.width;
      const initialHeight = initialWindowRectRef.current.height;

      const width = initialWindowRectRef.current.width - (minimumSize?.width ?? 0) + initialWindowRectRef.current.left;
      const height =
        initialWindowRectRef.current.height - (minimumSize?.height ?? 0) + initialWindowRectRef.current.top - parentTop;

      windowElementRef.current.style.left = `${Math.min(width, initialWindowRectRef.current.left + deltaLeft)}px`;
      windowElementRef.current.style.top = `${Math.min(height, initialWindowRectRef.current.top + deltaTop - parentTop)}px`;
      windowElementRef.current.style.width = `${Math.max(minimumSize?.width ?? 0, initialWidth + deltaWidth)}px`;
      windowElementRef.current.style.height = `${Math.max(minimumSize?.height ?? 0, initialHeight + deltaHeight)}px`;
    }
  };

  const handleResizeChangeEnd = () => {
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
    if (windowElementRef.current && styles.close) {
      windowElementRef.current.addEventListener("animationend", () => {
        onRequestClose?.(id);
      });

      windowElementRef.current.classList.add(styles.close);
    }
  };

  const handleMinimizeButtonClick = () => {
    if (windowElementRef.current && styles.minimize) {
      windowElementRef.current.addEventListener("animationend", () => {
        onRequestMinimize?.(id);
      });

      windowElementRef.current.classList.add(styles.minimize);
    }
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
    console.log("Window useLayoutEffect() onMount()");

    onMount();
  }, []);

  useLayoutEffect(() => {
    console.log("Window useLayoutEffect()");

    if (windowElementRef.current) {
      windowElementRef.current.style.width = `${size?.width}px`;
      windowElementRef.current.style.height = `${size?.height}px`;
    }
  }, [size?.width, size?.height]);

  // useLayoutEffect(() => {
  //   console.log("here");
  //   if (minimized && windowElementRef.current && styles.minimize) {
  //     windowElementRef.current.classList.add(styles.minimize);
  //   } else if (!minimized && windowElementRef.current && styles.minimize) {
  //     windowElementRef.current.classList.remove(styles.minimize);
  //   }
  // }, [minimized]);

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
      className={styles.Window}
      onPointerDown={handleWindowFocus}
    >
      <Frame
        absolute
        onResizeBegin={handleResizeChangeBegin}
        onResizeUpdate={handleResizeChangeUpdate}
        onResizeEnd={handleResizeChangeEnd}
      />
      <Titlebar
        onMoveBegin={handleResizeChangeBegin}
        onMoveUpdate={handlePositionChangeUpdate}
        onMoveEnd={handleResizeChangeEnd}
        onCloseButtonClick={handleCloseButtonClick}
        onMinimizeButtonClick={handleMinimizeButtonClick}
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
