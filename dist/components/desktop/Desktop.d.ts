import { default as React } from 'react';
import { Menu } from '..';
export type Client = {
    icon: React.ComponentProps<typeof Menu.Item>["icon"];
    title: string;
    client: React.ReactElement<{
        args?: Record<string, string>;
    }>;
    position?: {
        x: number;
        y: number;
    };
    size?: {
        width?: number;
        height?: number;
    };
    minimumSize?: {
        width?: number;
        height?: number;
    };
};
export default function Desktop(): React.JSX.Element;
