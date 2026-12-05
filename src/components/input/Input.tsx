import type { Component } from "../../types";

import { View, Text } from "..";

export default function Input({
  value,
  onValueChange,
  ...props
}: Component<
  {
    value: string;
    onValueChange?: (value: string) => void;
  },
  typeof View<"div">
>) {
  const handleInputBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    onValueChange?.(event.currentTarget.value);
  };

  return (
    <View spacing="8px" {...props}>
      <Text light caps fontSize="11px">
        Label
      </Text>
      <View rounded border>
        <View
          rounded
          border
          as="input"
          key={value}
          defaultValue={value}
          style={{
            minHeight: 32,
            border: "none",
            outline: "none",
            padding: "0 8px 0 8px",
            font: "14px/20px var(--intuition-default-font)",
          }}
          onBlur={handleInputBlur}
        />
      </View>
    </View>
  );
}
