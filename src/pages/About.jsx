import React from "react";
import Home from "./Home";

// About and Home are merged — same content & design.
// Home page is the source of truth; About re-renders it.
export default function About() {
  return <Home />;
}