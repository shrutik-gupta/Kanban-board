import React from "react";
import ThemeToggle from "./components/ThemeToggle";
import { ThemeProvider } from "./context/ThemeContext";
import KanbanBoard from "./components/KanbanBoard";

const App = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-bg-primary text-text-primary transition-colors duration-300">
        <div className="flex justify-end p-4">
          <ThemeToggle />
        </div>
        <KanbanBoard />
      </div>
    </ThemeProvider>
  );
};

export default App;
