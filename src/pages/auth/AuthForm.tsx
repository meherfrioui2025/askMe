import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

const AuthForm = () => {
  const { t } = useTranslation();
  return (
    <div className="auth-form">
      <div className="auth-form__social">
        <Button className="btn google"> {t("auth.social.google")}</Button>
        <Button className="btn facebook"> {t("auth.social.facebook")}</Button>
      </div>
      <div className="auth-form__divider" />
      <form className="auth-form__login">
        <Input type="email" placeholder={t("auth.form.email")} />
        <Input type="password" placeholder={t("auth.form.password")} />
        <Button type="submit" className="btn primary">
          {t("auth.form.submit")}
        </Button>
        <Link to="#" className="auth-form__forgot">
          {t("auth.form.forgot")}
        </Link>
      </form>
    </div>
  );
};

export default AuthForm;
