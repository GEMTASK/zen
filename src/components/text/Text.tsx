import type { Component } from "../../types";

import View from "../view";

import styles from "./Text.module.css";
import fontSizeStyles from "../../styles/fontSize.module.css";

// oxfmt-ignore
export default function Text<TDelegate extends React.ElementType = "div">({
  as: Component = "div",
  fontSize,
  className,
  children,
  ...props
}: Component<{
  as?: TDelegate | "div",
  fontSize?: "12px" | "14px",
  children: React.ReactNode,
}, typeof View<TDelegate>>) {
  const textClassName = [
    styles.Text,
    (fontSize && fontSizeStyles[`_${fontSize}`]) || fontSizeStyles._14px,
    className,
  ];

  const innerClassName = [
    fontSize && fontSizeStyles[`_${fontSize}`],
  ].filter(Boolean).join(" ");

  return (
    <View align="center" as={Component as React.ElementType} className={textClassName} {...props}>
      <span className={innerClassName}>
        {children}
      </span>
    </View>
  )
}
