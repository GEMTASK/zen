import type { Component } from "../../types";
import { CheckIcon } from "lucide-react";

import { View, Text, Icon } from "..";

export default function Checkbox({
  label,
  value,
  onValueChange,
  ...props
}: Component<
  {
    value: boolean;
    label?: string;
    onValueChange?: (value: boolean) => void;
  },
  typeof View<"input">
>) {
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onValueChange?.(event.currentTarget.checked);
  };

  return (
    <View
      horizontal
      clickable
      as="label"
      align="middle left"
      spacing="8px"

      {...props}
    >
      <View rounded fillColor={value ? "$primary" : "$icon"}>
        <View
          as="input"
          type="checkbox"
          checked={value}
          style={{ width: 24, height: 24, margin: 0, cursor: "pointer" }}
          onChange={handleInputChange}
        />
        {value && <Icon absolute icon={CheckIcon} size={24} color="white" />}
      </View>
      {label && <Text>{label}</Text>}
    </View>
  );
}
