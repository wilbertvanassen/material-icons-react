import * as React from 'react';
import { IconProps } from '../types.js';

const ArrowDownward = ({ 
  size = 24, 
  color = 'currentColor', 
  className = '',
  style,
  ...props 
}: IconProps) => (
  React.createElement('svg', {
    width: size,
    height: size,
    viewBox: '0 -960 960 960',
    fill: color,
    className: className,
    style: style,
    ...props
  }, React.createElement('path', { d: 'M440-800v487L216-537l-56 57 320 320 320-320-56-57-224 224v-487h-80Z' }))
);

export default ArrowDownward;