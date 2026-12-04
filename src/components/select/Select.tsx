import type { Component } from "../../types";

import { View, Text, Menu } from "..";

type OptionValue<TValue> = {
  label: React.ComponentProps<typeof Menu.Item>["title"];
  value?: TValue;
};

export default function Select<TValue extends string | number | null | undefined>({
  value,
  options,
  onValueChange,
  ...props
}: Component<
  {
    value: TValue;
    options: OptionValue<TValue>[];
    onValueChange?: (value: string | number | null | undefined) => void;
  },
  typeof Menu,
  "items" | "children"
>) {
  const handleMenuItemSelect = (value: string | number | null | undefined) => {
    onValueChange?.(value);
  };

  const menuItems = options.map((option) => (
    <Menu.Item selected={option.value === value} value={option.value} title={option.label} />
  ));

  return (
    <Menu items={menuItems} onItemSelect={handleMenuItemSelect} {...props}>
      <View as="label" spacing="8px">
        <Text light caps fontSize="11px">
          Label
        </Text>
        <Text>{options.find((option) => option.value === value)?.label}</Text>
      </View>
    </Menu>
  );
}
