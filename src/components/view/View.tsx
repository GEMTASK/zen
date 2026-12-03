import type { Component } from "../../types";

import styles from "./View.module.css";
import borderStyles from "../../styles/border.module.css";
import roundedStyles from "../../styles/rounded.module.css";
import paddingStyles from "../../styles/padding.module.css";
import spacingStyles from "../../styles/spacing.module.css";
import fillColorStyles from "../../styles/fillColor.module.css";

type ClassName = (undefined | false | string) | ClassName[];

// oxfmt-ignore
export default function View<TDelegate extends React.ElementType = "div">({
  as: Component = "div",
  horizontal,
  flex,
  padding,
  spacing,
  border,
  fillColor,
  absolute,
  shadow,
  rounded,
  selectable,
  children,
  className,
  ...props
}: Component<{
  as?: TDelegate | "div",
  horizontal?: boolean,
  flex?: boolean,
  padding?: "8px" | "16px" | "8px 16px",
  spacing?: "8px" | "16px",
  border?: boolean | "top" | "bottom",
  fillColor?: "$content" | "$panel" | "$gutter" | "$icon" | "$border",
  absolute?: boolean;
  shadow?: boolean,
  rounded?: boolean | "top",
  selectable?: boolean,
  className?: ClassName,
  children?: React.ReactNode,
}, TDelegate>) {
  const viewClassName = [
    styles.View,
    horizontal && styles.horizontal,
    flex && styles.flex,
    padding && paddingStyles[`_${padding.replace(/ /, "_")}`],
    spacing && spacingStyles[`_${spacing.replace(/ /, "_")}`],
    border && borderStyles[border !== true ? border.replace(/ /, "_") : "top_right_bottom_left"],
    fillColor && fillColorStyles[fillColor.replace(/\$/, "_")],
    absolute && styles.absolute,
    shadow && styles.shadow,
    rounded && roundedStyles[rounded !== true ? rounded.replace(/ /, "_") : "top_right_bottom_left"],
    selectable && styles.selectable,
    className,
  ].flat().filter(Boolean).join(" ");

  return (
    <Component className={viewClassName} {...props}>
      {children}
    </Component>
  );
}
