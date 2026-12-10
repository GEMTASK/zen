import type { Component } from "../../types";

import { View, Text, Icon } from "..";

import styles from "./Button.module.css";

export default function Button({
  pill,
  icon,
  rightIcon,
  primary,
  hover,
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
    active?: boolean;
    selected?: boolean;
    bold?: boolean;
  },
  typeof View<"button">
>) {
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

  return (
    <View
      horizontal
      as="button"
      padding={children ? "8px 16px" : "8px"}
      spacing="8px"
      align="middle center"
      className={buttonClassName}
      {...props}
    >
      {icon && <Icon icon={icon} size={16} style={{ margin: "-2px 0" }} />}
      {/* {children && <Text fontWeight={pill ? "500" : undefined}>{children}</Text>} */}
      {children && <Text fontWeight={bold ? "500" : undefined}>{children}</Text>}
      {rightIcon && <Icon icon={rightIcon} size={16} style={{ margin: `-2px ${horizontalIconMargin}px` }} />}
    </View>
  );
}
