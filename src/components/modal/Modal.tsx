import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { XIcon } from "lucide-react";

import type { Component } from "../../types";
import { View, Text, Button } from "..";

import styles from "./Modal.module.css";

export default function Modal({
  title,
  onRequestClose,
  ...props
}: Component<{ title: string; onRequestClose?: () => void }, typeof View<"dialog">>) {
  const [windowElement, setWindowElement] = useState<HTMLElement | null>();

  const dialogElementRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    setWindowElement(dialogElementRef.current?.closest("#window"));
  }, [windowElement]);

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
          <Button primary pill onClick={() => onRequestClose?.()}>
            Press Me
          </Button>
        </View>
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
