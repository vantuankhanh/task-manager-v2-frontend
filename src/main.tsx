import { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import "rsuite/dist/rsuite-no-reset.min.css";
import App from "@/App";
import LoadingLazy from "@/components/commons/loading/loading-lazy";
import { store } from "@/libs/store/store";
import "@/styles/index.css";
import "@/styles/layout/layout.scss";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);
root.render(
  <Provider store={store}>
    {/* React Router 7 navigates inside a React transition by default, which
        keeps the old page on screen, without the loading text, while the code
        of the next page downloads. */}
    <BrowserRouter useTransitions={false}>
      <Suspense fallback={<LoadingLazy />}>
        <App />
      </Suspense>
    </BrowserRouter>
  </Provider>,
);
