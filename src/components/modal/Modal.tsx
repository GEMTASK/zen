import React, { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { XIcon } from "lucide-react";

import type { Component } from "../../types";
import { View, Text, Button } from "..";

import styles from "./Modal.module.css";

export default function Modal({
  title,
  actions,
  children,
  onRequestClose,
  ...props
}: Component<
  {
    title: string;
    actions?: React.ReactElement<{ onClick?: (event: React.PointerEvent) => void }>[];
    onRequestClose?: () => void;
  },
  typeof View<"dialog">
>) {
  const [windowElement, setWindowElement] = useState<HTMLElement | null>();

  const dialogElementRef = useRef<HTMLDivElement>(null);

  //

  const handleRequestClose = () => {
    onRequestClose?.();
  };

  //

  useLayoutEffect(() => {
    setWindowElement(dialogElementRef.current?.closest("#window"));
  }, [windowElement]);

  //

  const modalContent = (
    <View absolute align="top center" style={{ inset: 0 }} {...props}>
      <View absolute className={styles.Overlay} />
      <View className={styles.Modal}>
        <View horizontal border="bottom" fillColor="$content" padding="12px 16px" spacing="16px" align="middle left">
          <Text flex fontSize="24px">
            {title}
          </Text>
          <Button pill icon={XIcon} onClick={() => onRequestClose?.()} />
        </View>
        <View fillColor="$content" padding="16px" align="middle center">
          {children}
        </View>
        {actions && (
          <View horizontal border="top" padding="12px 16px" fillColor="$panel" align="middle center">
            {actions.map((action, index) =>
              React.cloneElement(action, {
                key: index,
                onClick: (event: React.PointerEvent) => (action.props.onClick?.(event), handleRequestClose()),
              }),
            )}
          </View>
        )}
      </View>
    </View>
  );

  return (
    <>
      <View ref={dialogElementRef} />
      {windowElement && createPortal(modalContent, windowElement)}
    </>
  );
}
