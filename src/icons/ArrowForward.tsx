import * as React from 'react';
import { IconProps } from '../types.js';

const ArrowForward = ({ 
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
  }, React.createElement('path', { d: 'M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z' }))
);

export default ArrowForward;