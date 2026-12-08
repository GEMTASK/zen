import { useRef } from "react";

import type { Component } from "../../types";

import { View, Text } from "..";

const ResizeVertical = {
  NONE: 0,
  TOP: 1,
  BOTTOM: 2,
} as const;

const ResizeHorizontal = {
  NONE: 0,
  LEFT: 1,
  RIGHT: 2,
} as const;

type ResizeState = [
  (typeof ResizeVertical)[keyof typeof ResizeVertical],
  (typeof ResizeHorizontal)[keyof typeof ResizeHorizontal],
];

const getResizeState = (x: number, y: number, width: number, height: number) => {
  let vertical: ResizeState[0] = ResizeVertical.NONE;
  let horizontal: ResizeState[1] = ResizeHorizontal.NONE;

  switch (true) {
    case y < 32:
      vertical = ResizeVertical.TOP;
      break;
    case y > height - 32:
      vertical = ResizeVertical.BOTTOM;
      break;
  }

  switch (true) {
    case x < 32:
      horizontal = ResizeHorizontal.LEFT;
      break;
    case x > width - 32:
      horizontal = ResizeHorizontal.RIGHT;
      break;
  }

  return [vertical, horizontal] as const;
};

const getCursor = (vertical: ResizeState[0], horizontal: ResizeState[1]) => {
  switch (true) {
    case (vertical === ResizeVertical.TOP && horizontal === ResizeHorizontal.LEFT) ||
      (vertical === ResizeVertical.BOTTOM && horizontal === ResizeHorizontal.RIGHT):
      return "nwse-resize";
    case (vertical === ResizeVertical.TOP && horizontal === ResizeHorizontal.RIGHT) ||
      (vertical === ResizeVertical.BOTTOM && horizontal === ResizeHorizontal.LEFT):
      return "nesw-resize";
    case vertical === ResizeVertical.TOP || vertical === ResizeVertical.BOTTOM:
      return "ns-resize";
    case horizontal === ResizeHorizontal.LEFT || horizontal === ResizeHorizontal.RIGHT:
      return "ew-resize";
    default:
      return "";
  }
};

//
// Frame
//

export default function Frame({
  onUpdate,
  ...props
}: Component<{ onUpdate: (deltaX: number, deltaY: number) => void }, typeof View<"div">>) {
  const initialEventRef = useRef<{ x: number; y: number } | null>(null);

  const handlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);

    if (event.currentTarget) {
      const { clientX, clientY } = event;
      const { offsetLeft, offsetTop } = event.currentTarget;

      initialEventRef.current = {
        x: event.clientX,
        y: event.clientY,
      };
    }

    const clientRect = event.currentTarget.getBoundingClientRect();

    const [verticalResizeState, horizontalResizeState] = getResizeState(
      event.clientX - clientRect.left,
      event.clientY - clientRect.top,
      clientRect.width,
      clientRect.height,
    );
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (initialEventRef.current) {
      const x = event.clientX - initialEventRef.current.x;

      onUpdate(x, 0);
    }

    const clientRect = event.currentTarget.getBoundingClientRect();

    const [verticalResizeState, horizontalResizeState] = getResizeState(
      event.clientX - clientRect.left,
      event.clientY - clientRect.top,
      clientRect.width,
      clientRect.height,
    );

    event.currentTarget.style.cursor = getCursor(verticalResizeState, horizontalResizeState);
  };

  const handlePointerUp = () => {
    initialEventRef.current = null;

    // dragState.current = [ResizeVertical.NONE, ResizeHorizontal.NONE];
  };

  return <View onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} {...props} />;
}
