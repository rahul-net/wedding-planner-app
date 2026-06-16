import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.weddingplanner.app",
  appName: "Wedding Planner",
  webDir: "dist",
  server: { androidScheme: "https" },
};

export default config;
