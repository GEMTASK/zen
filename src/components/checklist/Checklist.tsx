import type { Component } from "../../types";

import { View, Text } from "..";

export default function Checklist({ ...props }: Component<object, typeof View<"div">>) {
  return (
    <View {...props}>
      <Text>Template</Text>
    </View>
  );
}
