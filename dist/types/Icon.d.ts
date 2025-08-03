import React from "react";
import { IconProps, IconName } from "./types";
interface MainIconProps extends IconProps {
    name: IconName;
}
declare const Icon: React.FC<MainIconProps>;
export default Icon;
