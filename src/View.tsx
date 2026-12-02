import { useState } from "react";

import styles from "./App.module.css";

type Component<TProps, TDelegate extends React.ElementType, TOmit extends string = ""> = TProps &
  Omit<React.ComponentProps<TDelegate>, keyof TProps | TOmit>;

type ClassName = string | ClassName[];

function View<TDelegate extends React.ElementType = "div">({
  as,
  flex,
  align,
  className,
  children,
  ...props
}: Component<{
  as?: TDelegate;
  flex?: boolean;
  align?: "center";
}, TDelegate>) {
  const Component = as ?? "div";

  const viewClassName = [
    styles.View,
    flex && styles.flex,
    className,
  ].filter((className) => className).join(" ");

  return (
    <>
      <Component
        className={viewClassName}
        {...props}
      >
        {children}
      </Component>
    </>
  );
}

function Text<TDelegate extends React.ElementType = "div">({
  as,
  light,
  children,
  ...props
}: {
  as?: TDelegate;
  light?: boolean;
} & React.ComponentProps<typeof View<TDelegate>>) {

  const textClassName = [
    styles.Text,
  ].filter((className) => className).join(" ");

  return (
    <View xxx align="foo" as={as as React.ElementType} {...props}>
      <span className={textClassName}>
        {children}
      </span>
    </View>
  );
}

function App() {
  return (
    <View flex align="center">
      <Text as="a" href="/">foo</Text>
      {/* <div xxx>foo</div> */}
    </View>
  )
}
