import { useImperativeHandle, useLayoutEffect, useRef } from "react";

import type { Component } from "../../types";

import { View, Text, Icon } from "..";

import styles from "./Button.module.css";

export default function Button({
  ref,
  pill,
  icon,
  rightIcon,
  primary,
  hover,
  fillColor,
  active,
  selected,
  bold,
  clickable,
  className,
  children,
  ...props
}: Component<
  {
    pill?: boolean;
    icon?: React.ComponentProps<typeof Icon>["icon"];
    rightIcon?: React.ComponentProps<typeof Icon>["icon"];
    primary?: boolean;
    hover?: boolean;
    fillColor?: React.ComponentProps<typeof View>["fillColor"];
    active?: boolean;
    selected?: boolean;
    bold?: boolean;
  },
  typeof View<"button">
>) {
  const buttonElementRef = useRef<HTMLButtonElement>(null);

  useImperativeHandle(ref, () => buttonElementRef.current!);

  const buttonClassName = [
    styles.Button,
    pill && styles.pill,
    icon && !children && styles.icon,
    primary && styles.primary,
    hover && styles.hover,
    active && styles.active,
    selected && styles.selected,
    className,
  ];

  const horizontalIconMargin = rightIcon?.displayName === "ChevronDown" ? -2 : 0;

  useLayoutEffect(() => {
    if (buttonElementRef.current) {
      buttonElementRef.current.style.setProperty(
        "--button-fill-color",
        fillColor ? `var(--intuition-${fillColor.slice(1)}-color)` : "var(--intuition-icon-color)",
      );
    }
  }, [fillColor]);

  return (
    <View
      horizontal
      as="button"
      ref={buttonElementRef}
      padding={children ? "8px 16px" : "8px"}
      spacing="8px"
      align="middle center"
      className={buttonClassName}
      {...props}
    >
      <View flex horizontal spacing="8px">
        {icon && <Icon icon={icon} size={16} style={{ margin: "-2px 0" }} />}
        {/* {children && <Text fontWeight={pill ? "500" : undefined}>{children}</Text>} */}
        {children && <Text fontWeight={bold ? "500" : undefined}>{children}</Text>}
      </View>
      {rightIcon && <Icon icon={rightIcon} size={16} style={{ margin: `-2px ${horizontalIconMargin}px` }} />}
    </View>
  );
}
