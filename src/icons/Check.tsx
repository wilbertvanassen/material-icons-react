import * as React from 'react';
import { IconProps } from '../types.js';

const Check = ({ 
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
  }, React.createElement('path', { d: 'M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z' }))
);

export default Check;