import type { Component } from "../../types";

import { View, Text } from "..";

import styles from "./Input.module.css";

export default function Input({
  value,
  label,
  flush,
  onValueChange,
  ...props
}: Component<
  {
    value?: string;
    label?: string;
    flush?: boolean;
    onValueChange?: (value: string) => void;
  },
  typeof View<"div">
>) {
  const handleInputBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    onValueChange?.(event.currentTarget.value);
  };

  const inputClassName = [styles.Input, flush && styles.flush];

  return (
    <View spacing="8px" {...props}>
      {label && (
        <Text light caps fontSize="11px">
          {label}
        </Text>
      )}
      <View rounded={!flush} border={flush ? "bottom" : true} className={inputClassName}>
        <View rounded as="input" key={value} defaultValue={value} onBlur={handleInputBlur} />
      </View>
    </View>
  );
}
