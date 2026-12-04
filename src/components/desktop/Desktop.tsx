import { useState } from "react";

import { View, Window } from "..";

import Styleguide from "../../clients/styleguide/Styleguide";

export default function Desktop() {
  const [windows, setWindows] = useState([
    { id: crypto.randomUUID(), position: { x: 100, y: 100 }, client: <Styleguide /> },
    { id: crypto.randomUUID(), position: { x: 450, y: 100 }, client: <Styleguide /> },
  ]);

  const [orderedWindowIds, setOrderedWindowIds] = useState<string[]>(
    windows.map((window) => window.id),
  );

  const handleWindowFocus = (id: string) => {
    if (orderedWindowIds.at(-1) !== id) {
      setOrderedWindowIds((orderedWindowIds) => [
        ...orderedWindowIds.filter((windowId) => windowId !== id),
        id,
      ]);
    }
  };

  const handleWindowUpdate = (id: string, position: { x: number; y: number }) => {
    setWindows((windows) =>
      windows.map((window) => (window.id === id ? { ...window, position } : window)),
    );
  };

  return (
    <View style={{ userSelect: "none" }}>
      {windows.map(({ id, position, client }) => (
        <Window
          key={id}
          id={id}
          position={position}
          order={orderedWindowIds.indexOf(id)}
          onFocus={handleWindowFocus}
          onUpdate={handleWindowUpdate}
        >
          {client}
        </Window>
      ))}
    </View>
  );
}
