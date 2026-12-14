import { I18nProvider } from "./i18n";
import React from "react";
import "./App.css";
import Home from "./pages/Home";
import ErrorBoundary from "./components/ErrorBoundary";

export default function App() {
  return <ErrorBoundary><I18nProvider><Home /></I18nProvider></ErrorBoundary>;
}
