import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import "assets/styles/index.css";
import Landing from "views/Landing";
import Profile from "views/Profile";
import Product from "views/Product";
import RouteEffects from "components/UI/RouteEffects";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <RouteEffects />
    <Switch>
      <Route path="/" exact component={Landing} />
      <Route path="/profile" exact component={Profile} />
      <Route path="/products" exact component={Product} />
      <Redirect to="/" />
    </Switch>
    <Analytics />
  </BrowserRouter>,
);
