import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import type { Component } from "../../types";

import { View } from "..";

export default function Popover({
  isVisible,
  content,
  contentOffset = 8,
  tooltip,
  children,
  onVisibilityChange,
  ...props
}: Component<
  {
    isVisible: boolean;
    content: React.ReactNode;
    contentOffset?: number;
    children: React.ReactElement<{
      ref: React.RefObject<HTMLDivElement | null>;
      clickable: boolean;
      tooltip: React.ReactNode;
      active: boolean;
      onBlur: React.FocusEventHandler;
      onClick: React.MouseEventHandler;
    }>;
    onVisibilityChange?: (isVisible: boolean) => void;
  },
  typeof View<"div">
>) {
  const [windowElement, setWindowElement] = useState<HTMLElement | null>();

  const childElementRef = useRef<HTMLDivElement>(null);
  const popoverElementRef = useRef<HTMLDivElement>(null);

  const handleDocumentPointerDown = useCallback(
    (event: PointerEvent) => {
      if (
        popoverElementRef.current &&
        popoverElementRef.current !== event.target &&
        !popoverElementRef.current?.contains(event.target as HTMLElement)
      ) {
        onVisibilityChange?.(false);
      }
    },
    [onVisibilityChange],
  );

  useLayoutEffect(() => {
    if (isVisible && childElementRef.current && popoverElementRef.current && windowElement) {
      const childClientRect = childElementRef.current.getBoundingClientRect();
      const popoverClientRect = popoverElementRef.current.getBoundingClientRect();
      const windowClientRect = windowElement.getBoundingClientRect();

      const view = {
        left: childClientRect.left - windowClientRect.left,
        top: childClientRect.top - windowClientRect.top,
      };

      popoverElementRef.current.style.left = `${childClientRect.left + 0 - windowClientRect.left}px`;
      popoverElementRef.current.style.top = `${childClientRect.bottom + 0 - windowClientRect.top + contentOffset}px`;

      // popoverElementRef.current.style.left = `${view.left - (tooltipClientRect.width - viewClientRect.width) / 2}px`;
      // popoverElementRef.current.style.top = `${view.top - tooltipClientRect.height - 8}px`;
    }

    setWindowElement(childElementRef.current?.closest("#window"));
  }, [isVisible, windowElement, contentOffset]);

  useEffect(() => {
    document.addEventListener("pointerdown", handleDocumentPointerDown);

    return () => {
      document.removeEventListener("pointerdown", handleDocumentPointerDown);
    };
  }, [handleDocumentPointerDown]);

  const popoverContent = (
    <View ref={popoverElementRef} absolute shadow rounded fillColor="$content" {...props}>
      {content}
    </View>
  );

  const onlyChild = React.Children.only(children);

  return (
    <>
      {React.isValidElement(onlyChild) &&
        React.cloneElement(onlyChild, {
          ref: childElementRef,
          clickable: true,
          active: isVisible || onlyChild.props.active,
          tooltip,
          onBlur: () => {
            onVisibilityChange?.(false);
          },
          onClick: (event: React.MouseEvent) => {
            onVisibilityChange?.(true);

            onlyChild.props.onClick?.(event);
          },
        })}
      {isVisible && windowElement && createPortal(popoverContent, windowElement)}
    </>
  );
}
