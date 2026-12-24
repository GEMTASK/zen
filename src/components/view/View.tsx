import React, { useImperativeHandle, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import type { Component } from "../../types";

import Divider from "../divider";

import styles from "./View.module.css";
import borderStyles from "../../styles/border.module.css";
import shadowStyles from "../../styles/shadow.module.css";
import roundedStyles from "../../styles/rounded.module.css";
import paddingStyles from "../../styles/padding.module.css";
import spacingStyles from "../../styles/spacing.module.css";
import fillColorStyles from "../../styles/fillColor.module.css";
import alignVerticalStyles from "../../styles/alignVerti.module.css";
import alignHorizontalStyles from "../../styles/alignHoriz.module.css";

type ClassName = (undefined | false | string) | ClassName[];

// oxfmt-ignore
export default function View<TDelegate extends React.ElementType = "div">({
  as: Component = "div",
  ref,
  horizontal,
  wrap,
  align,
  flex,
  padding,
  spacing,
  border,
  dividers,
  shadow,
  fillColor,
  absolute,
  rounded,
  selectable,
  tooltip,
  clickable,
  active,
  children,
  className,
  onLayout,
  ...props
}: Component<{
  as?: TDelegate | "div",
  horizontal?: boolean,
  wrap?: boolean,
  align?: "top center" | "middle left" | "middle center" | "middle justify" | "justify"
  flex?: boolean,
  padding?: "4px" | "8px" | "16px" | "24px" | "0px 8px" | "0px 16px" | "8px 0px" | "8px 16px" |"12px 16px",
  spacing?: "4px" | "8px" |"12px" | "16px" |"24px",
  border?: boolean | "top" | "bottom" |"right" | "top bottom",
  dividers?: boolean;
  shadow?: boolean | "light" | "heavy",
  fillColor?: false | "$primary" | "$content" | "$panel" | "$gutter" | "$icon" | "$border",
  absolute?: boolean;
  rounded?: boolean | "top" | "bottom",
  selectable?: boolean,
  tooltip?: React.ReactNode,
  clickable?: boolean,
  active?: boolean,
  className?: ClassName,
  children?: React.ReactNode,
  onLayout?: (element: HTMLElement) => void,
}, TDelegate>) {
  const [isTooltipVisible, setIstooltipVisible] = useState(false);
  const [windowElement, setWindowElement] = useState<HTMLElement | null>();

  const viewElementRef = useRef<HTMLDivElement>(null);
  const tooltipElementRef = useRef<HTMLDivElement>(null);

  //

  const handlePointerEnter = () => {
    if (tooltip) {
      setIstooltipVisible(true);
    }
  };

  const handlePointerLeave = () => {
    if (tooltip) {
      setIstooltipVisible(false);
    }
  };

  //

  useImperativeHandle(ref, () => viewElementRef.current);

  useLayoutEffect(() => {
    if (viewElementRef.current) {
      onLayout?.(viewElementRef.current);
    }
  }, [onLayout]);

  useLayoutEffect(() => {
    if (isTooltipVisible && viewElementRef.current && tooltipElementRef.current && windowElement) {
      const viewClientRect = viewElementRef.current.getBoundingClientRect();
      const tooltipClientRect = tooltipElementRef.current.getBoundingClientRect();
      const windowClientRect = windowElement.getBoundingClientRect();

      const view = {
        left: viewClientRect.left - windowClientRect.left,
        top: viewClientRect.top - windowClientRect.top
      };

      tooltipElementRef.current.style.left = `${view.left - (tooltipClientRect.width - viewClientRect.width) / 2}px`;
      tooltipElementRef.current.style.top = `${view.top - tooltipClientRect.height - 8}px`;
    }

    setWindowElement(viewElementRef.current?.closest("#window"));
  }, [isTooltipVisible, windowElement]);

  //

  const alignStyles = horizontal ? alignHorizontalStyles : alignVerticalStyles;

  const viewClassName = [
    styles.View,
    horizontal && styles.horizontal,
    wrap && styles.wrap,
    align && alignStyles[align.replace(/ /, "_")],
    flex && styles.flex,
    padding && paddingStyles[`_${padding.replace(/ /, "_")}`],
    spacing && spacingStyles[`_${spacing.replace(/ /, "_")}`],
    border && borderStyles[border !== true ? border.replace(/ /, "_") : "top_right_bottom_left"],
    shadow && shadowStyles[shadow !== true ? shadow : "light"],
    fillColor && fillColorStyles[fillColor.replace(/\$/, "_")],
    absolute && styles.absolute,
    rounded && roundedStyles[rounded !== true ? rounded.replace(/ /, "_") : "top_right_bottom_left"],
    selectable && styles.selectable,
    clickable && styles.clickable,
    className,
  ].flat().filter(Boolean).join(" ");

  const tooltipElement = tooltip && (
    <div ref={tooltipElementRef} className={styles.tooltip}>
      {tooltip}
    </div>
  );

  return (
    <>
      <Component
        ref={viewElementRef}
        className={viewClassName}
        tabIndex={clickable ? 0 : undefined}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        {...props}
      >
        {React.Children.map(children, (child, index) => (
          <>
            {dividers && index > 0 && <Divider />}
            {child}
          </>
        ))}
      </Component>
      {isTooltipVisible && windowElement && createPortal(tooltipElement, windowElement)}
    </>
  );
}
