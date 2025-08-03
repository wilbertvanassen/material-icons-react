import * as React from 'react';
import { IconProps } from '../types.js';

const Menu = ({ 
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
  }, React.createElement('path', { d: 'M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z' }))
);

export default Menu;