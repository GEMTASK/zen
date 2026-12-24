import { useEffect, useRef, useState } from "react";

import { View, Text } from "../../..";

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export default function Clock() {
  const [date, setDate] = useState(() => new Date());
  const timerRef = useRef(0);

  useEffect(() => {
    const updateDate = () => {
      const now = new Date();

      setDate(now);

      timerRef.current = window.setTimeout(() => {
        updateDate();
      }, 1000 - now.getMilliseconds());
    };

    updateDate();

    return () => {
      clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <View align="middle left">
      <Text>{timeFormatter.format(date)}</Text>
    </View>
  );
}
