import * as React from 'react';
import React__default from 'react';

interface IconProps {
    size?: number | string;
    color?: string;
    className?: string;
    style?: React.CSSProperties;
    [key: string]: any;
}
type IconName = 'add' | 'menu' | 'close' | 'settings' | 'home' | 'person' | 'search' | 'favorite' | 'star' | 'delete' | 'edit' | 'share' | 'download' | 'upload' | 'arrow_back' | 'arrow_forward' | 'arrow_upward' | 'arrow_downward' | 'check' | 'check_circle' | 'error' | 'warning' | 'info' | 'notifications' | 'calendar_today' | 'schedule' | 'history' | 'sync' | 'cloud_download' | 'visibility' | 'visibility_off' | 'lock' | 'lock_open' | 'help';

declare const Add: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Menu: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Close: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Settings: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Home: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Person: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Search: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Favorite: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Star: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Delete: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Edit: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Share: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Download: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Upload: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const ArrowBack: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const ArrowForward: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const ArrowUpward: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const ArrowDownward: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Check: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const CheckCircle: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Error: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Warning: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Info: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Notifications: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const CalendarToday: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Schedule: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const History: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Sync: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const CloudDownload: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Visibility: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const VisibilityOff: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Lock: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const LockOpen: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

declare const Help: ({ size, color, className, style, ...props }: IconProps) => React.ReactSVGElement;

interface MainIconProps extends IconProps {
    name: IconName;
}
declare const Icon: React__default.FC<MainIconProps>;

export { Add, ArrowBack, ArrowDownward, ArrowForward, ArrowUpward, CalendarToday, Check, CheckCircle, Close, CloudDownload, Delete, Download, Edit, Error, Favorite, Help, History, Home, Icon, IconName, IconProps, Info, Lock, LockOpen, Menu, Notifications, Person, Schedule, Search, Settings, Share, Star, Sync, Upload, Visibility, VisibilityOff, Warning };
