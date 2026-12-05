import type { Component } from "../../types";

import { View, Text, Checkbox, Input } from "..";

type ChecklistItem = {
  id: string;
  checkboxValue: boolean;
  inputValue: string;
};

function ChecklistItem({
  id,
  checkboxValue,
  inputValue,
  onItemCheckboxValueChange,
}: Component<
  {
    id: string;
    checkboxValue: boolean;
    inputValue: string;
    onItemCheckboxValueChange: (id: string, value: boolean) => void;
  },
  typeof View<"div">
>) {
  const handleCheckboxValueChange = (value: boolean) => {
    onItemCheckboxValueChange(id, value);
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
}: Component<
  { items: ChecklistItem[]; onValueChange: (items: ChecklistItem[]) => void },
  typeof View<"div">
>) {
  const handleItemCheckboxValueChange = (id: string, value: boolean) => {
    console.log(id, value);
  };

  return (
    <View flex spacing="4px" {...props}>
      {items.map(({ id, checkboxValue, inputValue }) => (
        <ChecklistItem
          id={id}
          key={id}
          checkboxValue={checkboxValue}
          inputValue={inputValue}
          onItemCheckboxValueChange={handleItemCheckboxValueChange}
        />
      ))}
    </View>
  );
}
