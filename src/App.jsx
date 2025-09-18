import Counter from "./components/Counter";
import ErrorBoundary from "./components/ErrorBoundary";
import "./index.css";

function App() {
  return (
    <div className="app-container">
      <h1>🚀 Error Boundary Counter App</h1>
      <ErrorBoundary>
        <Counter />
      </ErrorBoundary>
    </div>
  );
}

export default App;
