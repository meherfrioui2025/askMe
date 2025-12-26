import { useTranslation } from "react-i18next";

import LOGO from "../../assets/logo-app.png";
import AuthForm from "./AuthForm";

const AuthLayout = () => {
  const { t } = useTranslation();
  return (
    <div className="auth">
      <div className="auth__background" />
      <div className="auth__card">
        <img src={LOGO} alt="Logo AskMe" className="auth__logo" />
        <p className="auth__subtitle">{t("auth.title")}</p>
        <AuthForm />
        <footer className="auth__footer">
          © AskMe, Inc. 2025 · {t("footer.privacy")} · {t("footer.terms")}
        </footer>
      </div>
    </div>
  );
};

export default AuthLayout;
