import React from "react";

import type { Component } from "../../types";

import { View, Popover, Button, Divider } from "..";

function MenuDivider() {
  return <Divider style={{ margin: "8px 16px" }} />;
}

function MenuItem({
  title,
  value,
  children,
  onClick,
  _onSelect,
  ...props
}: Component<
  { title: string; value?: string; _onSelect?: (value: string | undefined) => void },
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
      // style={{ whiteSpace: "nowrap", ...style }}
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
      _onSelect?: (value: string) => void;
    }>[];
    onItemSelect?: (value: string | undefined) => void;
  },
  typeof Popover,
  "content"
>) {
  const handleItemSelect = (value: string) => {
    onItemSelect?.(value);
  };

  const popoverContent = (
    <View padding="8px 0px">
      {items.map((item, index) =>
        React.cloneElement(item, {
          key: index,
          _onSelect: handleItemSelect,
        }),
      )}
    </View>
  );

  return (
    <Popover content={popoverContent} {...props}>
      {children}
    </Popover>
  );
}

Menu.Item = MenuItem;
Menu.Divider = MenuDivider;
