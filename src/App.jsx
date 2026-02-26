import { MantineProvider, ColorSchemeScript } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import React from "react";
import { RouterProvider } from "react-router-dom";
import "@mantine/core/styles.css";
import "./App.css";
import "@mantine/carousel/styles.css";
import "@mantine/notifications/styles.css";
import { router } from "./router/router";

const App = () => {
  return (
    <>
      <ColorSchemeScript />
      <MantineProvider defaultColorScheme="light">
        <ModalsProvider>
          <RouterProvider router={router} />
        </ModalsProvider>
      </MantineProvider>
    </>
  );
};

export default App;
