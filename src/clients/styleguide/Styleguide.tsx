import { HomeIcon } from "lucide-react";

import { Button, Divider, Menu, Popover, Text, View } from "../../components";

const popoverContent = (
  <View padding="8px 0px">
    <Button hover>Menu Item 1</Button>
    <Button hover>Menu Item 2</Button>
  </View>
);

const menuItems = [<Button hover>Menu Item 1</Button>, <Button hover>Menu Item 2</Button>];

export default function Styleguide() {
  return (
    <View padding="16px">
      <View flex horizontal border="bottom" fillColor="$panel" padding="16px" spacing="16px">
        <Text flex as="a" href="/">
          Hello
        </Text>
        <Divider />
        <Text flex as="a" href="/">
          Hello
        </Text>
      </View>
      <Menu items={menuItems}>
        <View
          border="bottom"
          padding="16px"
          spacing="8px"
          fillColor="$gutter"
          tooltip="Some tooltip text"
        >
          <Text style={{ fontWeight: 500 }}>Header Title</Text>
          <Text light fontSize="12px">
            Hello
          </Text>
        </View>
      </Menu>
      <View selectable padding="16px">
        <Divider />
        <Text fontSize="24px">24px</Text>
        <Divider />
        <Text fontSize="18px">18px</Text>
        <Divider />
        <Text>14px</Text>
        <Divider />
        <Text fontSize="12px">12px</Text>
        <Divider />
      </View>
      <View horizontal spacing="8px">
        <Button pill icon={HomeIcon}>
          Press Me
        </Button>
        <Button primary pill icon={HomeIcon}>
          Press Me
        </Button>
      </View>
    </View>
  );
}
