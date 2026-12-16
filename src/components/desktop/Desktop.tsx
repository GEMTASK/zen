import React, { useState } from "react";
import { CalculatorIcon, CircleQuestionMarkIcon, EyeIcon, GlobeIcon, GpuIcon, PaletteIcon } from "lucide-react";

import { Menu, View, Window } from "..";

import About from "./clients/about";
import Styleguide from "./clients/styleguide/Styleguide";
import Browser from "./clients/browser";
import Fountain from "./clients/fountain";
import Eyes from "./clients/eyes";
import Calculator from "./clients/calculator";

import trianglesImage from "../../assets/wallpaper.jpg";

export type Client = {
  title: string;
  client: React.ReactElement<{ args?: Record<string, string> }>;
  position?: { x: number; y: number };
  size?: { width?: number; height?: number };
  minimumSize?: { width?: number; height?: number };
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

const clients = {
  about: {
    icon: CircleQuestionMarkIcon,
    title: "About Desktop",
    client: <About />,
    minimumSize: { width: 500, height: 255 },
  },
  styleguide: {
    icon: PaletteIcon,
    title: "Styleguide",
    client: <Styleguide />,
    // minimumSize: { width: undefined, height: undefined },
  },
  browser: {
    icon: GlobeIcon,
    title: "Browser",
    client: <Browser />,
    size: { width: 1500, height: 1100 },
  },
  fountain: {
    icon: GpuIcon,
    title: "Fountain",
    client: <Fountain />,
    size: { width: 300, height: 400 + 32 },
  },
  eyes: {
    icon: EyeIcon,
    title: "Eyes",
    client: <Eyes />,
    xsize: { width: 255, height: 165 },
  },
  calculator: {
    icon: CalculatorIcon,
    title: "Calculator",
    client: <Calculator />,
    size: { width: 255, height: 330 },
  },
};

const startupClients: Client[] = [
  { ...clients.styleguide, position: { x: 15, y: 15 } },
  // { ...clients.fountain, position: { x: 330, y: 15 } },
  // { ...clients.eyes, position: { x: 645, y: 15 } },
];

//
// Desktop
//

export default function Desktop() {
  const [windows, setWindows] = useState<(Client & { id: string })[]>(
    startupClients.map((client) => ({ id: crypto.randomUUID(), ...client })),
  );

  const [orderedWindowIds, setOrderedWindowIds] = useState(windows.map((window) => window.id));

  //

  const handleWindowFocus = (id: string) => {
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
    minimumSize: { width: number; height: number },
    initialSize: { width: number; height: number },
  ) => {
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
      setWindows((windows) => [...windows, client]);
      setOrderedWindowIds((windowIds) => [...windowIds, client.id]);
    }
  };

  const handleWWindowRequestClose = (id: string) => {
    setWindows((windows) => windows.filter((window) => window.id !== id));
    setOrderedWindowIds((windowIds) => windowIds.filter((windowId) => windowId !== id));
  };

  //

  const desktopMenuItems = [
    <Menu.Item value="about" icon={CircleQuestionMarkIcon} title="About Desktop" />, //
  ];

  const utilitiesMenuItems = [
    <Menu.Item value="browser" icon={clients.browser.icon} title="Browser" />,
    <Menu.Item value="styleguide" icon={clients.styleguide.icon} title="Styleguide" />,
    <Menu.Item value="fountain" icon={clients.fountain.icon} title="Fountain" />,
    <Menu.Item value="eyes" icon={clients.eyes.icon} title="Eyes" />,
    <Menu.Item value="calculator" icon={clients.calculator.icon} title="Calculator" />,
  ];

  //

  return (
    <View flex style={{ userSelect: "none" }}>
      <View id="window" horizontal shadow fillColor="$content" padding="0px 8px" style={{ zIndex: 1 }}>
        <Menu items={desktopMenuItems} contentOffset={0} onItemSelect={handleMenuItemSelect}>
          <Menu.Item bold title="Desktop" padding="8px" style={{ minHeight: 32 }} />
        </Menu>
        <Menu items={utilitiesMenuItems} contentOffset={0} onItemSelect={handleMenuItemSelect}>
          <Menu.Item title="Utilities" padding="8px" style={{ minHeight: 32 }} />
        </Menu>
      </View>
      <View
        flex
        style={{
          zIndex: 0,
          background: `url(${trianglesImage}) center center / cover`,
        }}
      >
        {windows.map(({ id, title, client, position, size, minimumSize }) => (
          <Window
            key={id}
            id={id}
            title={title}
            position={position}
            size={size}
            minimumSize={minimumSize}
            order={orderedWindowIds.indexOf(id)}
            onFocus={handleWindowFocus}
            onInitialLayout={handleWindowInitialLayout}
            onDimensionsChange={handleWindowDimensionsChange}
            onRequestClose={handleWWindowRequestClose}
          >
            {client}
          </Window>
        ))}
      </View>
    </View>
  );
}
