import React from "react";

import type { Component } from "../../types";

import { View } from "..";

import styles from "./List.module.css";

type Children = React.ReactElement<{ draggable: boolean; border: false | "top" }> | Children[];

export default function List({ children, ...props }: Component<{ children: Children }, typeof View<"div">>) {
  return (
    <View rounded border className={styles.List} {...props}>
      {React.Children.map(
        children,
        (child, index) =>
          React.isValidElement(child) &&
          React.cloneElement(child, {
            draggable: true,
            border: index !== 0 && "top",
          }),
      )}
    </View>
  );
}
