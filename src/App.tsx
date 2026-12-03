import { View, Text, Divider } from "./components";

function App() {
  return (
    <View>
      <View flex horizontal border="bottom" fillColor="$panel" padding="16px">
        <Text flex as="a" href="/">
          Hello
        </Text>
        <Divider />
        <Text flex as="a" href="/">
          Hello
        </Text>
      </View>
      <View border="bottom" padding="16px" fillColor="$gutter">
        <Text fontSize="12px">Hello</Text>
      </View>
      <View padding="16px">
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
    </View>
  );
}

export default App;
