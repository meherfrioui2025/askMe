import { useTranslation } from "react-i18next";
import { Link } from "react-router";

const NotFound = () => {
  const { t } = useTranslation();
  return (
    <div className="not-found">
      <div className="not-found__card">
        <h1 className="not-found__code">404</h1>
        <h2 className="not-found__title">{t("notFound.title")}</h2>
        <p className="not-found__description">{t("notFound.description")}</p>
        <div className="not-found__actions">
          <Link to="/" className="btn primary">
            {t("notFound.actions.home")}
          </Link>
          <Link to="/ask" className="btn ghost">
            {t("notFound.actions.ask")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
