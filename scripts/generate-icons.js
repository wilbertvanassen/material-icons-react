import fs from "fs";
import path from "path";
import https from "https";

// List of all Material Symbols (you can extend this)
const ICON_NAMES = [
  "add",
  "menu",
  "close",
  "settings",
  "home",
  "person",
  "search",
  "favorite",
  "star",
  "delete",
  "edit",
  "share",
  "download",
  "upload",
  "arrow_back",
  "arrow_forward",
  "arrow_upward",
  "arrow_downward",
  "check",
  "check_circle",
  "error",
  "warning",
  "info",
  "notifications",
  "calendar_today",
  "schedule",
  "history",
  "sync",
  "cloud_download",
  "visibility",
  "visibility_off",
  "lock",
  "lock_open",
  "help",
  // Add more icons as needed
];

const SVGR_TEMPLATE = `import * as React from 'react';
import { IconProps } from '../types.js';

const {{componentName}} = ({ 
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
  }, {{svgContent}})
);

export default {{componentName}};`;

async function downloadSVG(iconName) {
  const url = `https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/${iconName}/default/24px.svg`;

  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          if (res.statusCode === 200) {
            resolve(data);
          } else {
            reject(
              new Error(`Failed to download ${iconName}: ${res.statusCode}`)
            );
          }
        });
      })
      .on("error", reject);
  });
}

function extractSVGContent(svgString) {
  const match = svgString.match(/<svg[^>]*>(.*?)<\/svg>/s);
  const content = match ? match[1].trim() : "";

  // Convert SVG content to React.createElement calls
  return content.replace(/<path([^>]*)\/>/g, (match, attrs) => {
    // Extract attributes
    const d = attrs.match(/d="([^"]*)"/)?.[1] || "";
    return `React.createElement('path', { d: '${d}' })`;
  });
}

function toPascalCase(str) {
  return str
    .split(/[-_]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
}

async function generateIcons() {
  const srcDir = path.join(process.cwd(), "src");
  const iconsDir = path.join(srcDir, "icons");

  // Create directories
  if (!fs.existsSync(srcDir)) fs.mkdirSync(srcDir);
  if (!fs.existsSync(iconsDir)) fs.mkdirSync(iconsDir);

  const iconExports = [];
  const iconTypes = [];

  console.log("Generating icons...");

  for (const iconName of ICON_NAMES) {
    try {
      console.log(`Processing ${iconName}...`);

      const svgContent = await downloadSVG(iconName);
      const pathContent = extractSVGContent(svgContent);
      const componentName = toPascalCase(iconName);

      const componentCode = SVGR_TEMPLATE.replace(
        /\{\{componentName\}\}/g,
        componentName
      ).replace("{{svgContent}}", pathContent);

      const fileName = `${componentName}.tsx`;
      fs.writeFileSync(path.join(iconsDir, fileName), componentCode);

      iconExports.push(
        `export { default as ${componentName} } from './icons/${componentName}.js';`
      );
      iconTypes.push(`'${iconName}'`);

      // Small delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 100));
    } catch (error) {
      console.warn(`Failed to generate ${iconName}:`, error.message);
    }
  }

  // Generate types file
  const typesContent = `import * as React from 'react';

export interface IconProps {
  size?: number | string;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}

export type IconName = ${iconTypes.join(" | ")};
`;

  fs.writeFileSync(path.join(srcDir, "types.ts"), typesContent);

  // Generate main index file
  const indexContent = `${iconExports.join("\n")}

export * from './types.js';
export { default as Icon } from './Icon.js';
`;

  fs.writeFileSync(path.join(srcDir, "index.ts"), indexContent);

  console.log(`Generated ${iconExports.length} icons successfully!`);
}

generateIcons().catch(console.error);
