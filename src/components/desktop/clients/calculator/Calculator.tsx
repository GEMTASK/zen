import { useState } from "react";

import { View, Text, Button } from "../../..";

const OPERATORS: Record<"+", (a: number, b: number) => number> = {
  "+": (a: number, b: number) => a + b,
};

export default function Calculator() {
  const [value, setValue] = useState(0);
  const [display, setDisplay] = useState(value.toString());
  const [clear, setClear] = useState(true);
  const [op, setOp] = useState<keyof typeof OPERATORS>("+");

  const handleClearClick = () => {
    const value = 0;

    setValue(value);
    setDisplay(value.toString());

    setClear(true);
  };

  const handleNumericButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const { currentTarget } = event;

    if (currentTarget.value === "0" && display === "0") {
      return;
    }

    if (clear) {
      setDisplay(currentTarget.value);

      setClear(false);
    } else {
      setDisplay((display) => display + currentTarget.value);
    }
  };

  const handleOperatorClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    let updatedValue = value;
    let updatedDisplay = display;

    if (!clear) {
      const argument = Number(display);

      updatedValue = OPERATORS[op](value, argument);
      updatedDisplay = updatedValue.toString();

      setDisplay(updatedDisplay);
    }

    //

    if (event.currentTarget.value === "+") {
      setOp(event.currentTarget.value);
    }

    setValue(Number(updatedDisplay));

    setClear(true);

    // if (!clear) {
    //   const argument = Number(display);

    //   const updatedValue = OPERATORS[op](value, argument);

    //   setValue(updatedValue);
    //   setDisplay(updatedValue.toString());
    // } else {
    //   setValue(Number(display));

    //   if (event.currentTarget.value === "+") {
    //     setOp(event.currentTarget.value);
    //   }

    //   setClear(true);
    // }
  };

  const handleEqualsClick = () => {
    if (!clear) {
      const argument = Number(display);

      const updatedValue = OPERATORS[op](value, argument);

      setValue(0);
      setDisplay(updatedValue.toString());

      setClear(true);
    }
  };

  return (
    <View flex>
      <Text border="bottom" fontSize="32px" textAlign="right" padding="16px">
        {display}
      </Text>
      <View
        flex
        fillColor="$panel"
        padding="8px"
        spacing="8px"
        style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        <Button rounded onClick={handleClearClick}>
          C
        </Button>
        <Button rounded>÷</Button>
        <Button rounded>×</Button>
        <Button rounded>−</Button>
        <Button rounded value={7} onClick={handleNumericButtonClick}>
          7
        </Button>
        <Button rounded value={8} onClick={handleNumericButtonClick}>
          8
        </Button>
        <Button rounded value={9} onClick={handleNumericButtonClick}>
          9
        </Button>
        <Button rounded style={{ gridColumnStart: 4, gridRow: "2 / 4" }} onClick={handleOperatorClick}>
          +
        </Button>
        <Button rounded value={4} onClick={handleNumericButtonClick}>
          4
        </Button>
        <Button rounded value={5} onClick={handleNumericButtonClick}>
          5
        </Button>
        <Button rounded value={6} onClick={handleNumericButtonClick}>
          6
        </Button>
        <Button rounded value={1} onClick={handleNumericButtonClick}>
          1
        </Button>
        <Button rounded value={2} onClick={handleNumericButtonClick}>
          2
        </Button>
        <Button rounded value={3} onClick={handleNumericButtonClick}>
          3
        </Button>
        <Button rounded style={{ gridColumnStart: 4, gridRow: "4 / 6" }} onClick={handleEqualsClick}>
          =
        </Button>
        <Button rounded value={0} style={{ gridColumn: "1 / 3" }} onClick={handleNumericButtonClick}>
          0
        </Button>
        <Button rounded>.</Button>
      </View>
    </View>
  );
}
