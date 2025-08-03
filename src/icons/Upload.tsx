import * as React from 'react';
import { IconProps } from '../types.js';

const Upload = ({ 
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
  }, React.createElement('path', { d: 'M440-320v-326L336-542l-56-58 200-200 200 200-56 58-104-104v326h-80ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z' }))
);

export default Upload;