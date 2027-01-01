import { useRef } from "react";
import { MinusIcon, XIcon } from "lucide-react";

import type { Component } from "../../../../types";

import { Button, Text, View } from "../../..";

export default function Titlebar({
  children,
  onMoveBegin,
  onMoveUpdate,
  onMoveEnd,
  onCloseButtonClick,
  onMinimizeButtonClick,
  ...props
}: Component<
  {
    onMoveBegin: () => void;
    onMoveUpdate: (deltaX: number, deltaY: number) => void;
    onMoveEnd: () => void;
    onCloseButtonClick: () => void;
    onMinimizeButtonClick: () => void;
  },
  typeof View<"div">
>) {
  const initialEventRef = useRef<{ clientX: number; clientY: number } | null>(null);

  //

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

  const handleCloseButtonClick = () => {
    onCloseButtonClick();
  };

  const handleMinimizeButtonClick = () => {
    onMinimizeButtonClick();
  };

  //

  const buttonProps = {
    style: {
      padding: "6px 4px",
      color: "hsl(0, 0%, 25%)",
    },
    onPointerDown: (event: React.PointerEvent) => event.stopPropagation(),
    onPointerUp: (event: React.PointerEvent) => event.stopPropagation(),
  };

  return (
    <View
      horizontal
      border="bottom"
      fillColor="$gutter"
      rounded="top"
      align="middle justify"
      spacing="8px"
      style={{ padding: "4px 4px 3px 4px", borderColor: "hsl(from var(--intuition-border-color) h s calc(l - 2))" }}
      onPointerDown={handleTitlebarPointerDown}
      onPointerMove={handleTitlebarPointerMove}
      onPointerUp={handleTitlebarPointerUp}
      {...props}
    >
      <Button hover rounded fillColor="$border" icon={XIcon} {...buttonProps} onClick={handleCloseButtonClick} />
      <Text flex light textAlign="center" fontWeight="700">
        {children}
      </Text>
      <Button hover rounded fillColor="$border" icon={MinusIcon} {...buttonProps} onClick={handleMinimizeButtonClick} />
    </View>
  );
}
