import { Component, type ReactNode } from "react";
import { Button } from "rsuite";

// After a deploy the files of the previous build are gone, so a tab opened
// before it fails to import a page it has not opened yet. Browsers word that
// failure differently: Chromium, Firefox, Safari, and Vite's own error when the
// stylesheet of the page cannot be loaded.
const chunkLoadFailurePattern =
  /failed to fetch dynamically imported module|error loading dynamically imported module|importing a module script failed|unable to preload css/i;

interface IChunkErrorBoundaryState {
  error: unknown;
}

/**
 * What stays behind the "new version" dialog when the code of a page cannot be
 * loaded (ADR-021 section 4 of VTK IAM), instead of an empty page. Any other
 * error is thrown on as before.
 */
class ChunkErrorBoundary extends Component<
  { children: ReactNode },
  IChunkErrorBoundaryState
> {
  state: IChunkErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: unknown): IChunkErrorBoundaryState {
    return { error };
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (!(error instanceof Error && chunkLoadFailurePattern.test(error.message))) {
      throw error;
    }
    return (
      <div className="w-screen h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
        <p role="alert">
          This page could not be loaded, maybe because the application was just
          updated.
        </p>
        <Button appearance="primary" onClick={() => window.location.reload()}>
          Reload the page
        </Button>
      </div>
    );
  }
}

export default ChunkErrorBoundary;
