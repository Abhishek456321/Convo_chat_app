import React from "react";
import { MdOutlineError } from "react-icons/md";
interface propType {
  children: React.ReactNode;
}
interface stateType {
  hasError: boolean;
  error: Error | null;
}
export class ErrorBoundry extends React.Component<propType, stateType> {
  constructor(props: propType) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: Error): stateType {
    return { hasError: true, error: error };
  }
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.log("UI Rendering Error: ", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-screen bg-amber-50 flex justify-center items-center">
          <div className="flex flex-col items-center justify-center space-y-2">
            <h2 className="text-blue-600 font-bold text-2xl flex justify-center items-center space-x-1">
              <p>Something went wrong.</p> <MdOutlineError />
            </h2>
            <p className="text-blue-600 font-bold text-sm">
              {this.state.error?.message}
            </p>
          </div>
        </div>
      );
    } else {
      return this.props.children;
    }
  }
}
