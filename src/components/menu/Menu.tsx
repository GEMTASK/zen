import React from "react";

import type { Component } from "../../types";

import { View, Popover, Button } from "..";

function MenuItem({ title, children }: Component<{ title: string }, typeof Button>) {
  return (
    <Button
      hover
      // align="middle left"
      // fontWeight="400"
      // cornerRadius="0px"
      // tooltipAnchor="right"
      // style={{ whiteSpace: "nowrap", ...style }}
      // onClick={handleClick}
      // {...props}
    >
      {title ?? children}
    </Button>
  );
}

//

export default function Menu({
  items,
  children,
  ...props
}: Component<
  {
    items: React.ReactElement<{
      onSelect?: (value: string | undefined) => void;
    }>[];
  },
  typeof Popover,
  "content"
>) {
  const popoverContent = (
    <View padding="8px 0px">
      {items.map((item, index) =>
        React.cloneElement(item, {
          key: index,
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
