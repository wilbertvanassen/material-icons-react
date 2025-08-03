import * as React from 'react';
import { IconProps } from '../types.js';

const ArrowUpward = ({ 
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
  }, React.createElement('path', { d: 'M440-160v-487L216-423l-56-57 320-320 320 320-56 57-224-224v487h-80Z' }))
);

export default ArrowUpward;