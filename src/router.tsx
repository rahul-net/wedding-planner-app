import { createRouter, createHashHistory } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { routeTree } from "./routeTree.gen";

// Hash history → works on file:// (Capacitor Android WebView) and any static host.
export const router = createRouter({
  routeTree,
  history: createHashHistory(),
  context: { queryClient: undefined as unknown as QueryClient },
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
