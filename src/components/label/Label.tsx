import type { Component } from "../../types";

import { View, Text } from "..";

export default function Label({ label, children, ...props }: Component<{ label?: string }, typeof View<"div">>) {
  return (
    <View spacing="8px" {...props}>
      {label && (
        <Text light caps fontSize="11px">
          {label}
        </Text>
      )}
      {children}
    </View>
  );
}
