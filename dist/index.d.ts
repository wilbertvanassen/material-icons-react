import React$1 from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
    size?: number | string;
    color?: string;
    className?: string;
    style?: React.CSSProperties;
}
type IconName = 'add' | 'menu' | 'close' | 'settings' | 'home' | 'person' | 'search' | 'favorite' | 'star' | 'delete' | 'edit' | 'share' | 'download' | 'upload' | 'arrow_back' | 'arrow_forward' | 'arrow_upward' | 'arrow_downward' | 'check' | 'check_circle' | 'error' | 'warning' | 'info' | 'notifications' | 'calendar_today' | 'schedule' | 'history' | 'sync' | 'cloud_download' | 'visibility' | 'visibility_off' | 'lock' | 'lock_open' | 'help';

declare const Add: React$1.FC<IconProps>;

declare const Menu: React$1.FC<IconProps>;

declare const Close: React$1.FC<IconProps>;

declare const Settings: React$1.FC<IconProps>;

declare const Home: React$1.FC<IconProps>;

declare const Person: React$1.FC<IconProps>;

declare const Search: React$1.FC<IconProps>;

declare const Favorite: React$1.FC<IconProps>;

declare const Star: React$1.FC<IconProps>;

declare const Delete: React$1.FC<IconProps>;

declare const Edit: React$1.FC<IconProps>;

declare const Share: React$1.FC<IconProps>;

declare const Download: React$1.FC<IconProps>;

declare const Upload: React$1.FC<IconProps>;

declare const ArrowBack: React$1.FC<IconProps>;

declare const ArrowForward: React$1.FC<IconProps>;

declare const ArrowUpward: React$1.FC<IconProps>;

declare const ArrowDownward: React$1.FC<IconProps>;

declare const Check: React$1.FC<IconProps>;

declare const CheckCircle: React$1.FC<IconProps>;

declare const Error: React$1.FC<IconProps>;

declare const Warning: React$1.FC<IconProps>;

declare const Info: React$1.FC<IconProps>;

declare const Notifications: React$1.FC<IconProps>;

declare const CalendarToday: React$1.FC<IconProps>;

declare const Schedule: React$1.FC<IconProps>;

declare const History: React$1.FC<IconProps>;

declare const Sync: React$1.FC<IconProps>;

declare const CloudDownload: React$1.FC<IconProps>;

declare const Visibility: React$1.FC<IconProps>;

declare const VisibilityOff: React$1.FC<IconProps>;

declare const Lock: React$1.FC<IconProps>;

declare const LockOpen: React$1.FC<IconProps>;

declare const Help: React$1.FC<IconProps>;

interface MainIconProps extends IconProps {
    name: IconName;
}
declare const Icon: React$1.FC<MainIconProps>;

export { Add, ArrowBack, ArrowDownward, ArrowForward, ArrowUpward, CalendarToday, Check, CheckCircle, Close, CloudDownload, Delete, Download, Edit, Error, Favorite, Help, History, Home, Icon, IconName, IconProps, Info, Lock, LockOpen, Menu, Notifications, Person, Schedule, Search, Settings, Share, Star, Sync, Upload, Visibility, VisibilityOff, Warning };
