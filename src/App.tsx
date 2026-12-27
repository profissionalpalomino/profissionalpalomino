import { Route, Routes } from "react-router-dom";
import Index from "./pages/Index.tsx";
import Apps from "./pages/Apps.tsx";
import NotFound from "./pages/NotFound.tsx";

// O roteador vem de fora: BrowserRouter no navegador (main.tsx), StaticRouter na pré-geração (entry-server.tsx).
const App = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/apps" element={<Apps />} />
    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default App;
