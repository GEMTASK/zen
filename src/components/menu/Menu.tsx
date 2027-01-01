import React, { useState } from "react";

import type { Component } from "../../types";

import { View, Popover, Button, Divider, Text } from "..";

function MenuLabel({ label }: { label: string }) {
  return (
    <Text light caps style={{ margin: "8px 16px 6px 16px" }} fontSize="11px">
      {label}
    </Text>
  );
}

function MenuDivider() {
  return <Divider style={{ margin: "8px 16px" }} />;
}

function MenuItem({
  title,
  value,
  children,
  onClick,
  _onSelect,
  style,
  ...props
}: Component<
  {
    title: string;
    value?: string | number | null | undefined;
    _onSelect?: (value: string | number | null | undefined) => void;
  },
  typeof Button
>) {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);

    _onSelect?.(value);
  };

  return (
    <Button
      hover
      align="middle left"
      // fontWeight="400"
      // tooltipAnchor="right"
      style={{ whiteSpace: "nowrap", ...style }}
      onClick={handleClick}
      {...props}
    >
      {title ?? children}
    </Button>
  );
}

//

export default function Menu({
  items,
  children,
  onItemSelect,
  ...props
}: Component<
  {
    items: React.ReactElement<{
      _onSelect?: (value: string | number | null | undefined) => void;
    }>[];
    onItemSelect?: (value: string | number | null | undefined) => void;
  },
  typeof Popover,
  "isVisible" | "content"
>) {
  const [isPopoverVisible, setIsPopoverVisible] = useState(false);

  const handleItemSelect = (value: string | number | null | undefined) => {
    onItemSelect?.(value);

    setIsPopoverVisible(false);
  };

  const handlePopoverVisibilityChange = (isVisible: boolean) => {
    setIsPopoverVisible(isVisible);
  };

  const popoverContent = (
    <View padding="8px 0px">
      {items.map((item, index) =>
        React.cloneElement(item, {
          key: item.key ?? index,
          _onSelect: handleItemSelect,
        }),
      )}
    </View>
  );

  return (
    <Popover
      isVisible={isPopoverVisible}
      content={popoverContent}
      onVisibilityChange={handlePopoverVisibilityChange}
      {...props}
    >
      {children}
    </Popover>
  );
}

Menu.Item = MenuItem;
Menu.Label = MenuLabel;
Menu.Divider = MenuDivider;
