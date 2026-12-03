import type { Component } from "../../types";
import { View } from "..";

import styles from "./Divider.module.css";

// oxfmt-ignore
export default function Template({
  className,
  ...props
}: Component<object, typeof View<"div">>) {
  return (
    <View
      fillColor="divider"
      className={[styles.Divider, className]}
      {...props}
    />
  );
}
