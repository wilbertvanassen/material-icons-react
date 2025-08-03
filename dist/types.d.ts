export interface IconProps extends React.SVGProps<SVGSVGElement> {
    size?: number | string;
    color?: string;
    className?: string;
    style?: React.CSSProperties;
}
export type IconName = 'add' | 'menu' | 'close' | 'settings' | 'home' | 'person' | 'search' | 'favorite' | 'star' | 'delete' | 'edit' | 'share' | 'download' | 'upload' | 'arrow_back' | 'arrow_forward' | 'arrow_upward' | 'arrow_downward' | 'check' | 'check_circle' | 'error' | 'warning' | 'info' | 'notifications' | 'calendar_today' | 'schedule' | 'history' | 'sync' | 'cloud_download' | 'visibility' | 'visibility_off' | 'lock' | 'lock_open' | 'help';
