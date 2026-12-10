import { createRoot } from "react-dom/client";
import { handleAuthCallback } from "@netlify/identity";
import App from "./App";
import "./publisher.css";

const hash = new URLSearchParams(location.hash.slice(1));
const recovery = hash.get("recovery_token");
let callback;
let callbackError;
try {
  if (recovery) {
    history.replaceState(null, "", location.pathname + location.search);
    callback = { type: "recovery", token: recovery };
  } else {
    callback = await handleAuthCallback();
  }
} catch {
  callbackError = "This sign-in link is invalid or expired. Ask your administrator for a new invitation.";
}

createRoot(document.getElementById("root")).render(
  <App callback={callback} callbackError={callbackError} />,
);
