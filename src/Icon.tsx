import React from "react";
import { IconProps, IconName } from "./types";

// Dynamic imports map
const iconComponents: Record<
  string,
  () => Promise<{ default: React.ComponentType<IconProps> }>
> = {
  // This will be populated by the build process
};

interface MainIconProps extends IconProps {
  name: IconName;
}

const Icon: React.FC<MainIconProps> = ({ name, ...props }) => {
  const [IconComponent, setIconComponent] =
    React.useState<React.ComponentType<IconProps> | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    const loadIcon = async () => {
      try {
        setLoading(true);
        setError(false);

        // Convert icon name to component name
        const componentName = name
          .split(/[-_]/)
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join("");

        const iconModule = await import(`./icons/${componentName}`);
        setIconComponent(() => iconModule.default);
      } catch (err) {
        console.warn(`Failed to load icon: ${name}`);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadIcon();
  }, [name]);

  if (loading) {
    return (
      <div style={{ width: props.size || 24, height: props.size || 24 }} />
    );
  }

  if (error || !IconComponent) {
    // Fallback icon
    return (
      <svg
        width={props.size || 24}
        height={props.size || 24}
        viewBox="0 0 24 24"
        fill={props.color || "currentColor"}
        {...props}
      >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
      </svg>
    );
  }

  return <IconComponent {...props} />;
};

export default Icon;
