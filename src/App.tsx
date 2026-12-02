import { useState } from "react";

import styles from "./App.module.css";

type Component<TProps, TDelegate extends React.ElementType, TOmit extends string = ""> = TProps &
  Omit<React.ComponentProps<TDelegate>, keyof TProps | TOmit>;

type ClassName = string | ClassName[];

// oxfmt-ignore
function View<TDelegate extends React.ElementType = "div">({
  as: Component = "div",
  horizontal,
  flex,
  children,
  className,
  ...props
}: Component<{
    as?: TDelegate | "div",
    horizontal?: boolean,
    flex?: boolean,
    className?: ClassName,
    children?: React.ReactNode,
}, TDelegate, "children">) {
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
function Text<TDelegate extends React.ElementType = "div">({
  as: Component = "div",
  children,
  ...props
}: Component<{
  as?: TDelegate | "div",
}, TDelegate>) {
  return (
    <Component {...props}>
      {children}
    </Component>
  )
}

// oxfmt-ignore
function Text2<TDelegate extends React.ElementType = "div">({
  as: Component = "div",
  children,
  ...props
}: Component<{
  as?: TDelegate | "div",
}, TDelegate>) {
  return (
    <View as={Component as React.ElementType} {...props}>
      {children}
    </View>
  )
}

function Button(props: Component<object, typeof View<"div">>) {
  return <View as="button">Press Me</View>;
}

function Button2<TDelegate extends React.ElementType = "button">({
  as,
  ...props
}: Component<
  {
    as?: TDelegate | "div";
  },
  typeof View<"div">
>) {
  return (
    <View as={as as React.ElementType} {...props}>
      Press Me
    </View>
  );
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <View flex>
      <Text as="a" href="/" flex>
        Hello
      </Text>
      <Text flex>foo</Text>
      <Text2 flex>foo</Text2>
      <Button flex></Button>
      <Button2 flex as="button"></Button2>
    </View>
  );
}

export default App;
