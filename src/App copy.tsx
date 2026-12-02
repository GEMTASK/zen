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
  // as = "div",
  children,
  ...props
}: Component<{
  as?: TDelegate | "div",
}, TDelegate>) {
  return (
    <View
    //  as={as as React.ElementType} 
     {...(props as any)}>
      {children}
    </View>
  )
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <View>
      <Text as="a" href="/">
        Hello
      </Text>
    </View>
  );
}

export default App;
