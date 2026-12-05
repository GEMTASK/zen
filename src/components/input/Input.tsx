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
    value: string;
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
      <View
        rounded={!flush}
        border={flush ? "bottom" : true}
        style={{ margin: flush ? "-4px 0" : "0" }}
        className={inputClassName}
      >
        <View
          rounded
          as="input"
          key={value}
          defaultValue={value}
          style={{
            minHeight: flush ? 27 : 32,
            border: "none",
            outline: "none",
            padding: flush ? "0" : "0 8px 0 8px",
            width: "100%",
            font: "14px/20px var(--intuition-default-font)",
          }}
          onBlur={handleInputBlur}
        />
      </View>
    </View>
  );
}
