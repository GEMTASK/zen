import Button from "../../../button";
import Text from "../../../text";
import View from "../../../view";

export default function Calculator() {
  return (
    <View flex>
      <Text border="bottom" fontSize="32px" textAlign="right" padding="16px">
        0
      </Text>
      <View
        flex
        fillColor="$panel"
        padding="8px"
        spacing="8px"
        style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        <Button rounded>C</Button>
        <Button rounded>÷</Button>
        <Button rounded>×</Button>
        <Button rounded>−</Button>
        <Button rounded>7</Button>
        <Button rounded>8</Button>
        <Button rounded>9</Button>
        <Button rounded style={{ gridColumnStart: 4, gridRow: "2 / 4" }}>
          +
        </Button>
        <Button rounded>4</Button>
        <Button rounded>5</Button>
        <Button rounded>6</Button>
        <Button rounded>1</Button>
        <Button rounded>2</Button>
        <Button rounded>3</Button>
        <Button rounded style={{ gridColumnStart: 4, gridRow: "4 / 6" }}>
          =
        </Button>
        <Button rounded style={{ gridColumn: "1 / 3" }}>
          0
        </Button>
        <Button rounded>.</Button>
      </View>
    </View>
  );
}
