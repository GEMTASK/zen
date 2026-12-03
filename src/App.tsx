import { useRef, useState } from "react";

import type { Component } from "./types";

import { View, Text, Divider } from "./components";

function Styleguide() {
  return (
    <View padding="16px">
      <View flex horizontal border="bottom" fillColor="$panel" padding="16px" spacing="16px">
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
      <View selectable padding="16px">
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

function Window({
  position,
  children,
}: Component<{ position: { x: number; y: number } }, typeof View<"div">>) {
  const initialMoveEventRef = useRef<{ x: number; y: number } | null>(null);
  const windowElementRef = useRef<HTMLDivElement>(null);

  const handleTitlebarPointerDown = (event: React.PointerEvent) => {
    event.currentTarget.setPointerCapture(event.pointerId);

    if (windowElementRef.current) {
      initialMoveEventRef.current = {
        x: event.clientX - windowElementRef.current.offsetLeft,
        y: event.clientY - windowElementRef.current.offsetTop,
      };

      windowElementRef.current.style.willChange = "left, top";
    }
  };

  const handleTitlebarPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (windowElementRef.current && initialMoveEventRef.current) {
      windowElementRef.current.style.left = `${event.clientX - initialMoveEventRef.current.x}px`;
      windowElementRef.current.style.top = `${event.clientY - initialMoveEventRef.current.y}px`;
    }
  };

  const handleTitlebarPointerUp = () => {
    if (windowElementRef.current && initialMoveEventRef.current) {
      initialMoveEventRef.current = null;

      // onUpdate?.(id, windowElementRef.current.offsetLeft, windowElementRef.current.offsetTop);

      windowElementRef.current.style.willChange = "";
    }
  };
  return (
    <View
      absolute
      shadow
      rounded
      fillColor="$content"
      ref={windowElementRef}
      style={{
        left: position?.x,
        top: position?.y,
      }}
    >
      <View
        horizontal
        border="bottom"
        // padding="8px 16px"
        fillColor="$panel"
        style={{
          borderTopLeftRadius: 4,
          borderTopRightRadius: 4,
          justifyContent: "center",
          alignItems: "center",
          minHeight: 32,
        }}
        onPointerDown={handleTitlebarPointerDown}
        onPointerMove={handleTitlebarPointerMove}
        onPointerUp={handleTitlebarPointerUp}
      >
        <Text>Window</Text>
      </View>
      <View>{children}</View>
    </View>
  );
}

function Desktop() {
  const [windows, setWindows] = useState([
    { id: crypto.randomUUID(), position: { x: 100, y: 100 }, client: <Styleguide /> },
    { id: crypto.randomUUID(), position: { x: 100, y: 100 }, client: <Styleguide /> },
  ]);

  return (
    <View style={{ userSelect: "none" }}>
      {windows.map(({ id, position, client }) => (
        <Window key={id} position={position}>
          {client}
        </Window>
      ))}
    </View>
  );
}

function App() {
  return <Desktop />;
}

export default App;
