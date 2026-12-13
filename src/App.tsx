import { Suspense } from "react";
import { ToastContainer } from "react-toastify";
import Loading from "@/components/commons/loading/loading";
import LoadingLazy from "@/components/commons/loading/loading-lazy";
import ChunkErrorBoundary from "@/components/layouts/chunk-error-boundary";
import UpdateNotices from "@/components/layouts/update-notices";
import Router from "@/routes/routes";

const App = () => {
  return (
    <>
      {/* Their own boundary and fallback keep the dialogs mounted when a page
          fails to load or is still loading (ADR-021 of VTK IAM). */}
      <ChunkErrorBoundary>
        <Suspense fallback={<LoadingLazy />}>
          <Router />
        </Suspense>
      </ChunkErrorBoundary>
      <UpdateNotices />

      <ToastContainer
        position="top-right"
        autoClose={2000}
        limit={3}
        hideProgressBar
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        pauseOnHover={false}
      />

      <Loading />
    </>
  );
};

export default App;
