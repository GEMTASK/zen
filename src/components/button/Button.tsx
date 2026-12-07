import type { Component } from "../../types";

import { View, Text, Icon } from "..";

import styles from "./Button.module.css";

export default function Button({
  pill,
  icon,
  primary,
  hover,
  active,
  selected,
  clickable,
  className,
  children,
  ...props
}: Component<
  {
    pill?: boolean;
    icon?: React.ComponentProps<typeof Icon>["icon"];
    primary?: boolean;
    hover?: boolean;
    active?: boolean;
    selected?: boolean;
  },
  typeof View<"button">
>) {
  const buttonClassName = [
    styles.Button,
    pill && styles.pill,
    primary && styles.primary,
    hover && styles.hover,
    active && styles.active,
    selected && styles.selected,
    className,
  ];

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
      {children && <Text>{children}</Text>}
    </View>
  );
}
