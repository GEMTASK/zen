import React from 'react';

// 1. Define your component's own props
type BoxOwnProps<E extends React.ElementType> = {
  as?: E;
  variant?: 'primary' | 'secondary';
};

// 2. Merge with the target element's props, omitting collisions
type BoxProps<E extends React.ElementType> = BoxOwnProps<E> &
  Omit<React.ComponentPropsWithoutRef<E>, keyof BoxOwnProps<E>>;

// 3. Use a generic function with a strict default ('div')
export function Box<E extends React.ElementType = 'div'>({
  as,
  variant,
  ...rest
}: BoxProps<E>) {
  const Component = as || 'div';

  return <Component variant={variant} {...rest} />;
}
