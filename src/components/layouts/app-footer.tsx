import { Link } from "react-router-dom";
import { privacyNoticePath } from "@/libs/privacy/privacy-notice";

const AppFooter = () => {
  return (
    <div className="footer">
      "Talent is nothing without persistence." -
      <span className="font-bold ml-2">Dean Crawford</span>
      {/* The application's own personal data notice (ADR-020 of VTK IAM). */}
      <Link className="ml-6 text-blue-600 underline" to={privacyNoticePath}>
        Privacy notice
      </Link>
    </div>
  );
};

export default AppFooter;
