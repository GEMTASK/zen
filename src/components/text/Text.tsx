import React, { useContext } from "react";
import type { Component, FontSize } from "../../types";

import View from "../view";

import styles from "./Text.module.css";
import fontSizeStyles from "../../styles/fontSize.module.css";

type TextContext = {
  parentElementIsText: boolean;
};

const TextContext = React.createContext<TextContext>({
  parentElementIsText: false,
});

// oxfmt-ignore
export default function Text<TDelegate extends React.ElementType = "div">({
  as: Component = "div",
  light,
  caps,
  fontSize,
  className,
  children,
  ...props
}: Component<{
  as?: TDelegate | "div",
  light?: boolean,
  caps?: boolean,
  fontSize?: FontSize,
  children: React.ReactNode,
}, typeof View<TDelegate>>) {
  const { parentElementIsText } = useContext(TextContext);

  const innerClassName = [
    light && styles.light,
    caps && styles.caps,
    fontSize && fontSizeStyles[`_${fontSize}`],
  ].filter(Boolean).join(" ");

  if (parentElementIsText) {
    const InnerComponent = Component ?? "span";

    return (
      <InnerComponent className={innerClassName} {...props}>
        {children}
      </InnerComponent>
    );
  }

  const textClassName = [
    styles.Text,
    !fontSize && fontSizeStyles._14px,
    className,
  ].filter(Boolean).join(" ");

  return (
    <View align="center" as={Component as React.ElementType} {...props}>
      <span className={textClassName + " " + innerClassName}>
        <TextContext value={{ parentElementIsText: true }}>
          {children}
        </TextContext>
      </span>
    </View>
  );
}
