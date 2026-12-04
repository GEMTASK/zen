import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import type { Component } from "../../types";

import { View } from "..";

export default function Popover({
  content,
  children,
  ...props
}: Component<
  {
    content: React.ReactNode;
    children: React.ReactElement<{
      ref: React.RefObject<HTMLDivElement | null>;
      clickable?: boolean;
      onClick: React.MouseEventHandler;
    }>;
  },
  typeof View<"div">
>) {
  const [isVisible, setIsVisible] = useState(false);
  const [windowElement, setWindowElement] = useState<HTMLElement | null>();

  const childElementRef = useRef<HTMLDivElement>(null);
  const popoverElementRef = useRef<HTMLDivElement>(null);

  const handleDocumentPointerDown = useCallback((event: PointerEvent) => {
    if (
      popoverElementRef.current &&
      popoverElementRef.current !== event.target &&
      !popoverElementRef.current?.contains(event.target as HTMLElement)
    ) {
      setIsVisible(false);
    }
  }, []);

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
      popoverElementRef.current.style.top = `${childClientRect.bottom + 0 - windowClientRect.top + 8}px`;

      // popoverElementRef.current.style.left = `${view.left - (tooltipClientRect.width - viewClientRect.width) / 2}px`;
      // popoverElementRef.current.style.top = `${view.top - tooltipClientRect.height - 8}px`;
    }

    setWindowElement(childElementRef.current?.closest("#window"));
  }, [isVisible, windowElement]);

  useEffect(() => {
    document.addEventListener("pointerdown", handleDocumentPointerDown);

    return () => {
      document.removeEventListener("pointerdown", handleDocumentPointerDown);
    };
  }, [handleDocumentPointerDown]);

  const popoverContent = (
    <View
      ref={popoverElementRef}
      absolute
      shadow
      rounded
      fillColor="$content"
      // style={{ pointerEvents: "auto", ...style }}
      {...props}
    >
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
          onClick: (event: React.MouseEvent) => {
            setIsVisible(true);

            onlyChild.props.onClick?.(event);
          },
        })}
      {isVisible && windowElement && createPortal(popoverContent, windowElement)}
    </>
  );
}
