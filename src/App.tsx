import AuthLayout from "./pages/auth/AuthLayout";
import { LanguageSwitcher } from "./pages/swithc";

import "./styles/style.scss";

const App = () => {
  return (
    <>
      <LanguageSwitcher />
      <AuthLayout />
    </>
  );
};

export default App;
