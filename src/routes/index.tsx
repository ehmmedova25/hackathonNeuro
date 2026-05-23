import { createFileRoute } from "@tanstack/react-router";
// @ts-ignore - JSX file, no types
import App from "@/App.jsx";

export const Route = createFileRoute("/")({
  component: App,
});
