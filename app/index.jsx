import * as React from "react";
import * as ReactDOM from "react-dom/client";
import "./index.css";
import Popular from "./components/Popular";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
const Battle = React.lazy(() => import("./components/Battle"));
const Navbar = React.lazy(() => import("./components/Navbar"));
const Results = React.lazy(() => import("./components/Results"));
import Loader from "./components/Loader";

class App extends React.Component {
  state = {
    theme: "light",
  };
  toggleTheme = () => {
    this.setState(({ theme }) => ({
      theme: theme === "light" ? "dark" : "light",
    }));
  }
  render() {
    return (
      <Router>
        <div className={this.state.theme}>
          <div className="container">
            <Navbar theme={this.state.theme} toggleTheme={this.toggleTheme} />
            <React.Suspense fallback={<Loader/>}>
              <Routes>
                <Route path="/" element={<Popular />} />
                <Route path="/battle" element={<Battle />} />
                <Route path="/results" element={<Results />} />
              </Routes>
            </React.Suspense>
          </div>
        </div>
      </Router>
    );
  }
}

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
