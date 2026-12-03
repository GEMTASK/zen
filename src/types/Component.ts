type Exact<T, Shape> = T & {
  [K in Exclude<keyof T, keyof Shape>]?: never;
};

type Component<TProps, TDelegate extends React.ElementType, TOmit extends string = ""> = TProps &
  Omit<React.ComponentProps<TDelegate>, keyof TProps | TOmit>;

export {
  type Component
};
