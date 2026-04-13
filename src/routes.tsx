import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Transactions } from "./pages/Transactions";
import { Accounts } from "./pages/Accounts";
import { Investments } from "./pages/Investments";
import { CreditCards } from "./pages/CreditCards";
import { Settings } from "./pages/Settings";
import { Services } from "./pages/Services";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "transactions", Component: Transactions },
      { path: "accounts", Component: Accounts },
      { path: "investments", Component: Investments },
      { path: "credit-cards", Component: CreditCards },
      { path: "settings", Component: Settings },
      { path: "services", Component: Services },
    ],
  },
]);
