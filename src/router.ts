export type Route = "home" | "create" | "validate";

export function getRoute(): Route {
  const hash = window.location.hash.replace(/^#\/?/, "");
  if (hash === "create") return "create";
  if (hash === "validate") return "validate";
  return "home";
}

export function navigate(route: Route): void {
  const hash = route === "home" ? "#/" : `#/${route}`;
  if (window.location.hash !== hash) {
    window.location.hash = hash;
  }
}

export function onRouteChange(callback: (route: Route) => void): void {
  const handler = () => callback(getRoute());
  window.addEventListener("hashchange", handler);
  handler();
}
