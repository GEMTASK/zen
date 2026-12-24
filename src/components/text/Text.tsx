import React, { useContext } from "react";
import type { Component, FontSize } from "../../types";

import View from "../view";

import styles from "./Text.module.css";
import textColorStyles from "../../styles/textColor.module.css";
import textAlignStyles from "../../styles/textAlign.module.css";
import fontSizeStyles from "../../styles/fontSize.module.css";
import fontWeightStyles from "../../styles/fontWeight.module.css";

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
  textColor,
  textAlign,
  fontSize,
  fontWeight,
  className,
  children,
  ...props
}: Component<{
  as?: TDelegate | "div",
  light?: boolean,
  caps?: boolean,
  textColor?: false | "$primary" | "$content",
  textAlign?: "left" | "center"|"right",
  fontSize?: FontSize,
  fontWeight?: false | "500" | "600" | "700",
  children: React.ReactNode,
}, typeof View<TDelegate>>) {
  const { parentElementIsText } = useContext(TextContext);

  const innerClassName = [
    styles.inner,
    light && styles.light,
    caps && styles.caps,
    textColor && textColorStyles[textColor.replace(/\$/, "_")],
    textAlign && textAlignStyles[textAlign],
    fontSize && fontSizeStyles[`_${fontSize}`],
    fontWeight && fontWeightStyles[`_${fontWeight}`],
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
