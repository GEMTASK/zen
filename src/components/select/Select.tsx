import type { Component } from "../../types";

import { View, Text, Menu, Icon } from "..";
import { ChevronDownIcon } from "lucide-react";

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
  clickable,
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
      <Menu.Item selected={option.value === value} icon={option.icon} value={option.value} title={option.label} />
    ),
  );

  const optionValues = flattenedOptions.filter((option) => option !== null && typeof option !== "string");

  const option = optionValues.find((option) => option.value === value);

  return (
    <Menu items={menuItems} onItemSelect={handleMenuItemSelect} {...props}>
      <View as="label" clickable={clickable} spacing="8px">
        <View horizontal align="middle left">
          <Text light caps fontSize="11px">
            Label
          </Text>
          <Icon icon={ChevronDownIcon} size="14" style={{ opacity: 0.4, margin: "-2px 0" }} />
        </View>
        <View horizontal align="middle left" spacing="4px">
          {option?.icon && <Icon icon={option.icon} size={14} style={{ margin: "-2px 0" }} />}
          <Text>{optionValues.find((option) => option.value === value)?.label ?? "–"}</Text>
        </View>
      </View>
    </Menu>
  );
}
