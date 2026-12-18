import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { MOTION_ENABLED } from "./lib/farc/motion";
import { installPopGuard } from "./lib/farc/history-layers";

export const getRouter = () => {
  // Before the router adds its own popstate listener, so window-in-page back steps never reach it.
  installPopGuard();

  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    defaultViewTransition: MOTION_ENABLED,
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
