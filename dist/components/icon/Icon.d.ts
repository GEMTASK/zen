import { LucideIcon } from 'lucide-react';
import { Component } from '../../types';
import { View } from '..';
export default function Icon({ icon, ...props }: Component<{
    icon: LucideIcon;
}, typeof View<LucideIcon>>): import('react').JSX.Element;
