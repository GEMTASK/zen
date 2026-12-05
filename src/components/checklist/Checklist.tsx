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
  onCheckboxValueChange,
  onInputValueChange,
}: Component<
  {
    id: string;
    checkboxValue: boolean;
    inputValue: string;
    onCheckboxValueChange: (id: string, value: boolean) => void;
    onInputValueChange: (id: string, value: string) => void;
  },
  typeof View<"div">
>) {
  const handleCheckboxValueChange = (value: boolean) => {
    onCheckboxValueChange(id, value);
  };

  const handleInputValueChange = (value: string) => {
    onInputValueChange(id, value);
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
  onValueChange,
  ...props
}: Component<{ items: ChecklistItem[]; onValueChange?: (items: ChecklistItem[]) => void }, typeof View<"div">>) {
  const handleItemCheckboxValueChange = (id: string, value: boolean) => {
    onValueChange?.(items.map((item) => (item.id === id ? { ...item, checkboxValue: value } : item)));
  };

  const handleItemInputValueChange = (id: string, value: string) => {
    onValueChange?.(items.map((item) => (item.id === id ? { ...item, inputValue: value } : item)));
  };

  return (
    <View flex spacing="4px" {...props}>
      {items.map(({ id, checkboxValue, inputValue }) => (
        <ChecklistItem
          id={id}
          key={id}
          checkboxValue={checkboxValue}
          inputValue={inputValue}
          onCheckboxValueChange={handleItemCheckboxValueChange}
          onInputValueChange={handleItemInputValueChange}
        />
      ))}
    </View>
  );
}
