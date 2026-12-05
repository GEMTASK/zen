import type { Component } from "../../types";

import { View, Text, Checkbox, Input } from "..";

type ChecklistItem = {
  checkboxValue: boolean;
  inputValue: string;
};

function ChecklistItem({
  checkboxValue,
  inputValue,
}: Component<{ checkboxValue: boolean; inputValue: string }, typeof View<"div">>) {
  return (
    <View flex horizontal align="middle left" spacing="8px">
      <Checkbox value={checkboxValue} />
      <Input flex flush value={inputValue} />
    </View>
  );
}

export default function Checklist({
  items,
  ...props
}: Component<{ items: ChecklistItem[] }, typeof View<"div">>) {
  return (
    <View flex spacing="4px" {...props}>
      {items.map(({ checkboxValue, inputValue }) => (
        <ChecklistItem checkboxValue={checkboxValue} inputValue={inputValue} />
      ))}
    </View>
  );
}
