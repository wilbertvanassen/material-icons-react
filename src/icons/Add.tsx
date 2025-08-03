import * as React from 'react';
import { IconProps } from '../types.js';

const Add = ({ 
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
  }, React.createElement('path', { d: 'M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z' }))
);

export default Add;