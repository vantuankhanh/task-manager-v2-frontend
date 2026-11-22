import { Link } from "react-router-dom";
import {
  AuthHeader,
  AuthSubmitButton,
} from "@/components/pages/auth/auth-ui";
import { signInUrl } from "@/libs/auth/session-store";
import { privacyNoticePath } from "@/libs/privacy/privacy-notice";

// The sign-in page: one button that leaves for VTK IAM, which asks for the
// password or offers Google, and comes back.
const Login = () => (
  <div className="box-center flex-col bg-white min-h-full min-w-full overflow-hidden px-4">
    <div
      className="bg-white py-20 px-8 sm:px-20 shadow-xl rounded-xl relative "
      style={{ maxWidth: "26rem" }}
    >
      <AuthHeader
        title="Task Manager"
        subtitle="Sign in with the email address your account was created for."
      />
      <AuthSubmitButton onClick={() => window.location.assign(signInUrl())}>
        Sign in
      </AuthSubmitButton>
      {/* Readable before signing in, as the IAM asks to accept it (ADR-020). */}
      <p className="mt-6 text-center text-sm">
        <Link className="text-blue-600 underline" to={privacyNoticePath}>
          Privacy notice
        </Link>
      </p>
    </div>
  </div>
);

export default Login;
