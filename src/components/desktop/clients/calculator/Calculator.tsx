import Button from "../../../button";
import Text from "../../../text";
import View from "../../../view";

export default function Calculator() {
  return (
    <View flex>
      <Text border="bottom" fontSize="24px" textAlign="right" padding="16px">
        0
      </Text>
      <View flex fillColor="$panel" padding="8px" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
        <Button rounded>C</Button>
        <Button rounded>C</Button>
        <Button rounded>C</Button>
        <Button rounded>C</Button>
      </View>
    </View>
  );
}
