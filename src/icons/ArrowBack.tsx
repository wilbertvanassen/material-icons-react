import * as React from 'react';
import { IconProps } from '../types.js';

const ArrowBack = ({ 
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
  }, React.createElement('path', { d: 'm313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z' }))
);

export default ArrowBack;