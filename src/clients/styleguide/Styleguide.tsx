import { HomeIcon } from "lucide-react";

import { Button, Divider, Text, View } from "../../components";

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
      <View
        clickable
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
      <Button pill icon={HomeIcon} onClick={() => alert("Clicked!")}>
        Press Me
      </Button>
    </View>
  );
}
