import React, { useState } from "react";
import { CircleQuestionMarkIcon, MinusIcon } from "lucide-react";

import clients from "./clients";

import { Menu, View, Window } from "..";

import Clock from "./components/clock";

// import trianglesImage from "../../assets/wallpaper.jpg";

import styles from "./Desktop.module.css";

export type Client = {
  icon: React.ComponentProps<typeof Menu.Item>["icon"];
  title: string;
  client: React.ReactElement<{ args?: Record<string, string> }>;
  position?: { x: number; y: number };
  size?: { width?: number; height?: number };
  minimumSize?: { width?: number; height?: number };
  minimized?: boolean;
};

function initClient(clients: Record<string, Client>, clientName: string, args?: Record<string, string>) {
  const client = clients[clientName];

  if (client) {
    return {
      ...client,
      id: crypto.randomUUID(),
      client: React.cloneElement(client.client, {
        args,
      }),
    };
  }

  throw new Error("Client does not exist");
}

const startupClients: Client[] = [
  // { ...clients.styleguide, position: { x: 15, y: 15 } },
  // { ...clients.fountain, position: { x: 330, y: 15 } },
  // { ...clients.eyes, position: { x: 645, y: 15 } },
];

//
// Desktop
//

export default function Desktop() {
  const clientName = location.pathname.slice(1).split("/").at(-1);

  if (clientName) {
    const args = new URLSearchParams(window.location.search);
    const argsObject = Object.fromEntries(args.entries());

    const client = initClient(clients, clientName, argsObject);

    if (client) {
      startupClients.push(client);
    }
  }

  const [windows, setWindows] = useState<(Client & { id: string })[]>(
    startupClients.map((client) => ({ id: crypto.randomUUID(), ...client })),
  );

  const [orderedWindowIds, setOrderedWindowIds] = useState(windows.map((window) => window.id));

  //

  const handleWindowFocus = (id: string) => {
    console.log("handleWindowFocus", windows[0]?.size);

    setWindows((windows) => windows.map((window) => (window.id !== id ? window : { ...window, minimized: false })));

    if (orderedWindowIds.at(-1) !== id) {
      setOrderedWindowIds((orderedWindowIds) => [...orderedWindowIds.filter((windowId) => windowId !== id), id]);
    }
  };

  const handleWindowDimensionsChange = (
    id: string,
    position: { x: number; y: number },
    size: { width: number; height: number },
  ) => {
    console.log("handleWindowDimensionsChange", position, size);

    setWindows((windows) => {
      return windows.map((window) => (window.id === id ? { ...window, position, size } : window));
    });
  };

  const handleWindowInitialLayout = (
    id: string,
    initialSize: { width: number; height: number },
    minimumSize: { width: number; height: number },
  ) => {
    console.log("handleWindowInitialLayout", minimumSize);

    setWindows((windows) =>
      windows.map((window) =>
        window.id === id
          ? {
              ...window,
              ...(!window.position && {
                position: {
                  x: Math.ceil((document.body.clientWidth - initialSize.width) / 2),
                  y: Math.ceil((document.body.clientHeight - initialSize.height - 32) / 2),
                },
              }),
              ...(!window.minimumSize && { minimumSize: minimumSize }),
              size: initialSize,
            }
          : window,
      ),
    );
  };

  const handleMenuItemSelect = (clientName?: string | number | null) => {
    if (typeof clientName !== "string") {
      return;
    }

    const client = initClient(clients, clientName);

    if (client) {
      setWindows((windows) => [...windows, { ...client, minimized: false }]);
      setOrderedWindowIds((windowIds) => [...windowIds, client.id]);
    }
  };

  const handleWWindowRequestClose = (id: string) => {
    setWindows((windows) => windows.filter((window) => window.id !== id));
    setOrderedWindowIds((windowIds) => windowIds.filter((windowId) => windowId !== id));
  };

  const handleWWindowRequestMinimize = (id: string) => {
    setWindows((windows) => windows.map((window) => (window.id === id ? { ...window, minimized: true } : window)));
  };

  //

  const desktopMenuItems = [
    <Menu.Item key="about" value="about" icon={CircleQuestionMarkIcon} title="About Desktop" />, //
  ];

  const utilitiesMenuItems = [
    <Menu.Item key="browser" value="browser" icon={clients.browser.icon} title="Browser" />,
    <Menu.Item key="styleguide" value="styleguide" icon={clients.styleguide.icon} title="Styleguide" />,
    <Menu.Item key="fountain" value="fountain" icon={clients.fountain.icon} title="Fountain" />,
    <Menu.Item key="eyes" value="eyes" icon={clients.eyes.icon} title="Eyes" />,
    <Menu.Item key="calculator" value="calculator" icon={clients.calculator.icon} title="Calculator" />,
    <Menu.Item key="clock" value="clock" icon={clients.clock.icon} title="Clock" />,
    <Menu.Item key="calendar" value="calendar" icon={clients.calendar.icon} title="Calendar" />,
  ];

  //

  return (
    <View flex style={{ userSelect: "none" }}>
      <View id="window" horizontal shadow align="justify" fillColor="$content" padding="0px 16px" style={{ zIndex: 1 }}>
        <View horizontal style={{ marginLeft: -8 }}>
          <Menu items={desktopMenuItems} contentOffset={0} onItemSelect={handleMenuItemSelect}>
            <Menu.Item bold title="Desktop" padding="8px" style={{ minHeight: 32 }} />
          </Menu>
          <Menu items={utilitiesMenuItems} contentOffset={0} onItemSelect={handleMenuItemSelect}>
            <Menu.Item title="Utilities" padding="8px" style={{ minHeight: 32 }} />
          </Menu>
        </View>
        <Clock />
      </View>
      {/*  */}
      <View flex className={styles.Desktop}>
        <View absolute /* shadow */ padding="16px" className={styles.Dock}>
          <View rounded padding="8px 0px" fillColor="$content">
            {windows.map(({ id, icon, title, minimized }) => (
              <Menu.Item
                key={id}
                icon={icon}
                title={title}
                selected={id === orderedWindowIds.at(-1)}
                rightIcon={minimized ? MinusIcon : undefined}
                onClick={() => handleWindowFocus(id)}
              />
            ))}
          </View>
        </View>
        {windows
          .filter(({ minimized }) => !minimized)
          .map(({ id, title, client, position, size, minimumSize, minimized }) => (
            <Window
              key={id}
              id={id}
              title={title}
              position={position}
              size={size}
              minimumSize={minimumSize}
              order={orderedWindowIds.indexOf(id)}
              minimized={!!minimized}
              onFocus={handleWindowFocus}
              onInitialLayout={handleWindowInitialLayout}
              onDimensionsChange={handleWindowDimensionsChange}
              onRequestClose={handleWWindowRequestClose}
              onRequestMinimize={handleWWindowRequestMinimize}
            >
              {client}
            </Window>
          ))}
      </View>
    </View>
  );
}
