import { Component } from '../../../../types';
import { View } from '../../..';
export default function Titlebar({ children, onMoveBegin, onMoveUpdate, onMoveEnd, onCloseButtonClick, ...props }: Component<{
    onMoveBegin: () => void;
    onMoveUpdate: (deltaX: number, deltaY: number) => void;
    onMoveEnd: () => void;
    onCloseButtonClick: () => void;
}, typeof View<"div">>): import('react').JSX.Element;
