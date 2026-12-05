import type { Component } from "../../types";

import { View, Text, Checkbox, Input } from "..";

type ChecklistItem = {
  id: string;
  checkboxValue: boolean;
  inputValue: string;
};

function ChecklistItem({
  checkboxValue,
  inputValue,
}: Component<{ checkboxValue: boolean; inputValue: string }, typeof View<"div">>) {
  const handleCheckboxValueChange = (value: boolean) => {
    console.log(value);
  };

  const handleInputValueChange = (value: string) => {
    console.log(value);
  };

  return (
    <View flex horizontal align="middle left" spacing="8px">
      <Checkbox value={checkboxValue} onValueChange={handleCheckboxValueChange} />
      <Input flex flush value={inputValue} onValueChange={handleInputValueChange} />
    </View>
  );
}

export default function Checklist({
  items,
  ...props
}: Component<{ items: ChecklistItem[] }, typeof View<"div">>) {
  return (
    <View flex spacing="4px" {...props}>
      {items.map(({ id, checkboxValue, inputValue }) => (
        <ChecklistItem key={id} checkboxValue={checkboxValue} inputValue={inputValue} />
      ))}
    </View>
  );
}
