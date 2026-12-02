import React, { useState } from "react";

import styles from "./App.module.css";

type Exact<T, Shape> = T & {
  [K in Exclude<keyof T, keyof Shape>]?: never;
};

type Component<TProps, TDelegate extends React.ElementType, TOmit extends string = ""> = TProps &
  Omit<React.ComponentProps<TDelegate>, keyof TProps | TOmit>;

type ClassName = string | ClassName[];

// oxfmt-ignore
function View<TDelegate extends React.ElementType = "div">({
  as: Component = "div",
  horizontal,
  flex,
  align,
  children,
  className,
  ...props
}: Component<{
  as?: TDelegate | "div",
  horizontal?: boolean,
  flex?: boolean,
  align?: "center",
  className?: ClassName,
  children?: React.ReactNode,
}, TDelegate>) {
  const viewClassName = [
    styles.View,
    horizontal && styles.horizontal,
    flex && styles.flex,
    className,
  ].flat().filter(Boolean).join(" ");

  return (
    <Component className={viewClassName} {...props}>
      {children}
    </Component>
  );
}

// oxfmt-ignore
function Text2<TDelegate extends React.ElementType = "div">({
  as: Component = "div",
  children,
  ...props
}: Component<{
  as?: TDelegate | "div",
  children: React.ReactNode,
}, typeof View<TDelegate>>) {
  return (
    <View align="center" as={Component as React.ElementType} {...props}>
      {children}
    </View>
  )
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <View flex align="center">
      <Text2 flex as="a" href="/">
        Hello
      </Text2>
    </View>
  );
}

export default App;
