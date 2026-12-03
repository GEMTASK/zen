import { View, Text, Divider } from "./components";

function App() {
  return (
    <View>
      <View flex horizontal border="bottom" padding="16px" fillColor="_panel">
        <Text flex as="a" href="/">
          Hello
        </Text>
        <Divider />
        <Text flex as="a" href="/">
          Hello
        </Text>
      </View>
      <View border="bottom" padding="16px" fillColor="_gutter">
        <Text fontSize="12px">Hello</Text>
      </View>
    </View>
  );
}

export default App;
