import type { Component } from "../../types";

import styles from "./View.module.css";
import borderStyles from "../../styles/border.module.css";
import paddingStyles from "../../styles/padding.module.css";
import fillColorStyles from "../../styles/fillColor.module.css";

type ClassName = (undefined | false | string) | ClassName[];

// oxfmt-ignore
export default function View<TDelegate extends React.ElementType = "div">({
  as: Component = "div",
  horizontal,
  flex,
  padding,
  border,
  fillColor,
  children,
  className,
  ...props
}: Component<{
  as?: TDelegate | "div",
  horizontal?: boolean,
  flex?: boolean,
  padding?: "16px",
  border?: boolean | "top" | "bottom",
  fillColor?: "$content" | "$panel" | "$gutter" | "$icon" | "$border",
  className?: ClassName,
  children?: React.ReactNode,
}, TDelegate>) {
  const viewClassName = [
    styles.View,
    horizontal && styles.horizontal,
    flex && styles.flex,
    padding && paddingStyles[`_${padding.replace(/ /, "_")}`],
    border && borderStyles[border !== true ? border.replace(/ /, "_") : "top_right_bottom_left"],
    fillColor && fillColorStyles[fillColor.replace(/\$/, "_")],
    className,
  ].flat().filter(Boolean).join(" ");

  return (
    <Component className={viewClassName} {...props}>
      {children}
    </Component>
  );
}
