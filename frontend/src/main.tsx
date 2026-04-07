import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import UserContext from "./context/UserContext.tsx";
import store from "./redux/store.ts";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <UserContext>
          <App />
        </UserContext>
      </Provider>
    </BrowserRouter>
  </StrictMode>,
);
