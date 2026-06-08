// Patch Node fs before Metro loads — queues file opens on Windows (EMFILE fix).
require("graceful-fs").gracefulify(require("fs"));

const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");
const { withUniwindConfig } = require("uniwind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Lower concurrency to avoid exhausting Windows file-handle limits.
config.maxWorkers = 1;

// Avoid crawling lucide package barrels (thousands of icon modules).
config.resolver.blockList = [
  /node_modules[/\\]lucide-react-native[/\\]dist[/\\]esm[/\\]lucide-react-native\.mjs$/,
  /node_modules[/\\]lucide-react[/\\]dist[/\\]esm[/\\]lucide-react\.mjs$/,
  /node_modules[/\\]lucide-react-native[/\\]dist[/\\]esm[/\\]icons[/\\]index\.mjs$/,
  /node_modules[/\\]lucide-react[/\\]dist[/\\]esm[/\\]icons[/\\]index\.mjs$/,
];

const defaultResolveRequest = config.resolver.resolveRequest;

function resolveLucideIcon(context, moduleName, platform) {
  const nativePrefix = "lucide-react-native/dist/esm/icons/";
  const webPrefix = "lucide-react/dist/esm/icons/";

  if (moduleName.startsWith(nativePrefix)) {
    const iconFile = moduleName.slice(nativePrefix.length).replace(/\.mjs$/, "");
    const filePath = path.resolve(
      __dirname,
      "node_modules/lucide-react-native/dist/esm/icons",
      `${iconFile}.mjs`,
    );
    return { type: "sourceFile", filePath };
  }

  if (moduleName.startsWith(webPrefix)) {
    const iconFile = moduleName.slice(webPrefix.length).replace(/\.mjs$/, "");
    const filePath = path.resolve(
      __dirname,
      "node_modules/lucide-react/dist/esm/icons",
      `${iconFile}.mjs`,
    );
    return { type: "sourceFile", filePath };
  }

  return null;
}

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    platform === "web" &&
    ["@expo/ui/swift-ui", "@expo/ui/swift-ui/modifiers"].includes(moduleName)
  ) {
    return { type: "empty" };
  }

  const lucideResolution = resolveLucideIcon(context, moduleName, platform);
  if (lucideResolution) {
    return lucideResolution;
  }

  if (defaultResolveRequest) {
    return defaultResolveRequest(context, moduleName, platform);
  }

  return context.resolveRequest(context, moduleName, platform);
};

module.exports = withUniwindConfig(config, {
  cssEntryFile: "./src/global.css",
  debug: false,
});
