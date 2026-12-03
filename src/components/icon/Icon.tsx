import { type LucideIcon } from "lucide-react";

import type { Component } from "../../types";

import { View } from "..";

export default function Icon({
  icon,
  ...props
}: Component<{ icon: LucideIcon }, typeof View<LucideIcon>>) {
  return <View as={icon} {...props} />;
}
