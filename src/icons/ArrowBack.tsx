import React from 'react';
import { IconProps } from '../types';

const ArrowBack: React.FC<IconProps> = ({ 
  size = 24, 
  color = 'currentColor', 
  className = '',
  style,
  ...props 
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    className={className}
    style={style}
    {...props}
  >
    <path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z"/>
  </svg>
);

export default ArrowBack;