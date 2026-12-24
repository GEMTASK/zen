import { useState } from "react";
import { ChevronDownIcon, HomeIcon } from "lucide-react";

import { View, Text, Divider, Button, Menu, Modal, List, Table } from "../../..";
import { Checkbox, Checklist, Form, Input, Select } from "../../..";

const InputField = Form.Field.withComponent(Input);

const handleMenuItemClick = () => {
  console.log("Menu Item 1");
};

const menuItems = [
  <Menu.Label label="Menu Label" />,
  <Menu.Item value="1" icon={HomeIcon} title="Menu Item 1" onClick={handleMenuItemClick} />,
  <Menu.Item value={2} icon={HomeIcon} title="Longer Menu Item 2" />,
  <Menu.Divider />,
  <Menu.Label label="Menu Label" />,
  <Menu.Item icon={HomeIcon} title="Menu Item with no Value" />,
];

const selectOptions = [
  "Options",
  { value: 1, icon: HomeIcon, label: "Option One" },
  { value: 2, icon: HomeIcon, label: "Option Two" },
  { value: 3, icon: HomeIcon, label: "Option Three" },
  null,
  [
    "More Options",
    { value: 4, icon: HomeIcon, label: "Option Four" },
    { value: 5, icon: HomeIcon, label: "Option Five" },
    { value: 6, icon: HomeIcon, label: "Option Six" },
  ],
];

//
// Styleguide
//

export default function Styleguide() {
  const [selectValue, setSelectValue] = useState(1);
  const [checkboxValue, setCheckboxValue] = useState(false);
  const [formFields, setFormFields] = useState({ username: "john.smith" });
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [checklistItems, setChecklistItems] = useState([
    { id: "0", checkboxValue: true, inputValue: "Checklist item" },
    { id: "1", checkboxValue: true, inputValue: "Another checklist item" },
  ]);

  //

  const handleMenuItemSelect = (value: string | number | null | undefined) => {
    console.log(value);
  };

  const handleSelectValueChange = (value: string | number | null | undefined) => {
    if (typeof value !== "number") {
      return;
    }

    setSelectValue(value);
  };

  const handleCheckboxValueChange = (value: boolean) => {
    setCheckboxValue(value);
  };

  const handleFormFieldChange = (name: string, value: string | number | null | undefined) => {
    console.log(name, value);
  };

  const handleChecklistValueChange = (items: { id: string; checkboxValue: boolean; inputValue: string }[]) => {
    setChecklistItems(items);
  };

  //

  const modalActions = [
    <Button primary pill>
      Press Me
    </Button>,
  ];

  return (
    <View flex>
      <View flex horizontal border="bottom">
        <View flex fillColor="$panel" style={{ height: 32 }} />
        <View flex fillColor="$gutter" style={{ height: 32 }} />
        <View flex fillColor="$icon" style={{ height: 32 }} />
        <View flex fillColor="$border" style={{ height: 32 }} />
      </View>
      <View horizontal border="bottom" fillColor="$panel" padding="16px" spacing="16px">
        <Text flex as="a" href="/">
          Hello
        </Text>
        <Divider />
        <Text flex as="a" href="/">
          Hello
        </Text>
      </View>
      <View flex padding="16px" spacing="16px">
        <View>
          <Button pill onClick={() => setIsModalVisible(true)}>
            Open Modal
          </Button>
        </View>
        <Menu items={menuItems} onItemSelect={handleMenuItemSelect}>
          <View border="bottom" padding="16px" spacing="8px" fillColor="$panel" tooltip="Some tooltip text">
            <Text style={{ fontWeight: 500 }}>Header Title</Text>
            <Text light fontSize="12px">
              Hello
            </Text>
          </View>
        </Menu>
        <View horizontal align="middle justify">
          <Select value={selectValue} options={selectOptions} onValueChange={handleSelectValueChange} />
          <Menu items={menuItems} onItemSelect={handleMenuItemSelect}>
            <Button pill tooltip="Some tooltip text" rightIcon={ChevronDownIcon}>
              Press Me
            </Button>
          </Menu>
        </View>
        <View horizontal spacing="16px" style={{ zIndex: 1000 }}>
          <Checkbox label="Do you agree?" value={checkboxValue} onValueChange={handleCheckboxValueChange} />
          <Checkbox label="I do not agree" value={checkboxValue} onValueChange={handleCheckboxValueChange} />
        </View>
        <Form fields={formFields} spacing="16px" onFieldChange={handleFormFieldChange}>
          <InputField name="username" label="Input Label" />
          <InputField name="password" label="Input Label" />
        </Form>
        <View>
          <Checklist items={checklistItems} onValueChange={handleChecklistValueChange} />
        </View>
        <View selectable dividers border="top bottom">
          <Text fontSize="32px">32px</Text>
          <Text fontSize="24px">24px</Text>
          <Text fontSize="18px">18px</Text>
          <Text>14px</Text>
          <Text fontSize="12px">12px</Text>
          <Text fontSize="11px">11px</Text>
        </View>
        <List>
          <Text key="a" padding="12px 16px">
            Foo
          </Text>
          <Text key="b" padding="12px 16px">
            Bar
          </Text>
        </List>
      </View>
      <View horizontal align="middle center" padding="16px" spacing="16px">
        <Button pill icon={HomeIcon}>
          Press Me
        </Button>
        <Button primary pill icon={HomeIcon}>
          Press Me
        </Button>
      </View>
      {/* <View>
        <Table></Table>
      </View> */}
      {isModalVisible && (
        <Modal
          title="Modal Title"
          actions={modalActions}
          style={{ maxWidth: 600 }}
          onRequestClose={() => setIsModalVisible(false)}
        >
          <Text selectable padding="24px">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
            ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </Text>
        </Modal>
      )}
    </View>
  );
}
