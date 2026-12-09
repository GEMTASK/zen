import { useState } from "react";
import { CircleQuestionMarkIcon } from "lucide-react";

import { Menu, View, Window } from "..";

import Styleguide from "../../clients/styleguide/Styleguide";

export default function Desktop() {
  const [windows, setWindows] = useState([
    { id: crypto.randomUUID(), position: { x: 100, y: 100 }, client: <Styleguide /> },
    { id: crypto.randomUUID(), position: { x: 500, y: 100 }, client: <Styleguide /> },
  ]);

  const [orderedWindowIds, setOrderedWindowIds] = useState<string[]>(windows.map((window) => window.id));

  const handleWindowFocus = (id: string) => {
    if (orderedWindowIds.at(-1) !== id) {
      setOrderedWindowIds((orderedWindowIds) => [...orderedWindowIds.filter((windowId) => windowId !== id), id]);
    }
  };

  const handleWindowUpdate = (id: string, position: { x: number; y: number }) => {
    setWindows((windows) => {
      return windows.map((window) => (window.id === id ? { ...window, position } : window));
    });
  };

  const desktopMenuItems = [<Menu.Item icon={CircleQuestionMarkIcon} title="About Desktop" />];

  return (
    <View style={{ userSelect: "none" }}>
      <View id="window" horizontal shadow fillColor="$content" padding="0px 8px">
        <Menu items={desktopMenuItems} contentOffset={0}>
          <Menu.Item bold title="Desktop" padding="8px" />
        </Menu>
        <Menu items={desktopMenuItems} contentOffset={0}>
          <Menu.Item title="Utilities" padding="8px" />
        </Menu>
      </View>
      <View style={{ zIndex: -1 }}>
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
    </View>
  );
}
