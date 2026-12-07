import { useEffect, useRef } from "react";

import type { Component } from "../../types";
import { View, Text, Button } from "..";

import styles from "./Modal.module.css";

export default function Modal({
  title,
  onRequestClose,
  ...props
}: Component<{ title: string; onRequestClose?: () => void }, typeof View<"dialog">>) {
  const dialogElementRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (dialogElementRef.current) {
      dialogElementRef.current.show();
    }
  }, []);

  return (
    <View absolute align="top center" className={styles.Modal} {...props}>
      <View absolute className={styles.Overlay} />
      <View shadow>
        <View border="bottom" fillColor="$content" padding="16px">
          <Text>{title}</Text>
        </View>
        <View fillColor="$content" padding="16px">
          <Button primary pill onClick={() => onRequestClose?.()}>
            Press Me
          </Button>
        </View>
      </View>
    </View>
  );
}
