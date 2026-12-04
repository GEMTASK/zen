import type { Component } from "../../types";

import { View, Text, Icon } from "..";

import styles from "./Button.module.css";

export default function Button({
  pill,
  icon,
  clickable,
  className,
  children,
  ...props
}: Component<
  { pill?: boolean; icon?: React.ComponentProps<typeof Icon>["icon"] },
  typeof View<"button">
>) {
  const buttonClassName = [styles.Button, pill && styles.pill, className];

  return (
    <View
      horizontal
      as="button"
      padding="8px 16px"
      spacing="8px"
      className={buttonClassName}
      style={{ justifyContent: "center", alignItems: "center" }}
      {...props}
    >
      {icon && <Icon icon={icon} size={16} />}
      <Text>{children}</Text>
    </View>
  );
}
