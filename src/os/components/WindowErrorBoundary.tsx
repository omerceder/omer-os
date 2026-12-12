import { Component, type ErrorInfo, type ReactNode } from 'react';
import { isChunkLoadError, reloadOnceForNewVersion } from '@/lib/newVersion';
import { Button } from '@/ui';

export interface WindowErrorBoundaryProps {
  appTitle: string;
  children: ReactNode;
}

interface WindowErrorBoundaryState {
  hasFailed: boolean;
}

/** Keeps one broken app from taking down the desktop. The only class component. */
export class WindowErrorBoundary extends Component<
  WindowErrorBoundaryProps,
  WindowErrorBoundaryState
> {
  override state: WindowErrorBoundaryState = { hasFailed: false };

  static getDerivedStateFromError(): WindowErrorBoundaryState {
    return { hasFailed: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    // The app's file is gone after a deploy: the new version fixes it, so reload (once).
    if (isChunkLoadError(error) && reloadOnceForNewVersion()) return;
    console.error(`${this.props.appTitle} crashed`, error, info.componentStack);
  }

  private readonly handleRetry = (): void => {
    this.setState({ hasFailed: false });
  };

  override render(): ReactNode {
    if (!this.state.hasFailed) return this.props.children;
    return (
      <div
        role="alert"
        className="m-2 flex grow flex-col items-start gap-12 bg-white p-16 bevel-field"
      >
        <p className="m-0">
          {this.props.appTitle} has performed an illegal operation and will be shut down. Try again,
          or close the window and open it again.
        </p>
        <Button className="h-23 px-12" onClick={this.handleRetry}>
          Try again
        </Button>
      </div>
    );
  }
}
