import type { Component } from "../../types";

import { View, Text, Menu } from "..";

type OptionValue<TValue> =
  | string
  | null
  | {
      icon?: React.ComponentProps<typeof Menu.Item>["icon"];
      label: React.ComponentProps<typeof Menu.Item>["title"];
      value: TValue;
    };

type OptionValueArray<TValue> = OptionValue<TValue> | OptionValue<TValue>[];

export default function Select<TValue extends string | number | null | undefined>({
  value,
  options,
  onValueChange,
  ...props
}: Component<
  {
    value: TValue;
    options: OptionValueArray<TValue>[];
    onValueChange?: (value: string | number | null | undefined) => void;
  },
  typeof Menu,
  "items" | "children"
>) {
  const handleMenuItemSelect = (value: string | number | null | undefined) => {
    onValueChange?.(value);
  };

  const flattenedOptions = options.flat() as OptionValue<TValue>[];

  const menuItems = flattenedOptions.map((option) =>
    option === null ? (
      <Menu.Divider />
    ) : typeof option === "string" ? (
      <Menu.Label label={option} />
    ) : (
      <Menu.Item
        selected={option.value === value}
        icon={option.icon}
        value={option.value}
        title={option.label}
      />
    ),
  );

  const optionValues = flattenedOptions.filter(
    (option) => option !== null && typeof option !== "string",
  );

  return (
    <Menu items={menuItems} onItemSelect={handleMenuItemSelect} {...props}>
      <View as="label" spacing="8px">
        <Text light caps fontSize="11px">
          Label
        </Text>
        <Text>{optionValues.find((option) => option.value === value)?.label ?? "–"}</Text>
      </View>
    </Menu>
  );
}
