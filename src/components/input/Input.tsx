import type { Component } from "../../types";

import { View, Text, Label } from "..";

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
  typeof View<"input">
>) {
  const handleInputBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    onValueChange?.(event.currentTarget.value);
  };

  const inputClassName = [styles.Input, flush && styles.flush];

  return (
    <View flex as="label" spacing="8px">
      {label && (
        <Text light caps clickable fontSize="11px" tabIndex={-1}>
          {label}
        </Text>
      )}
      <View rounded={!flush} border={flush ? "bottom" : true} fillColor="$content" className={inputClassName}>
        <View rounded as="input" key={value} defaultValue={value} onBlur={handleInputBlur} {...props} />
      </View>
    </View>
  );
}
