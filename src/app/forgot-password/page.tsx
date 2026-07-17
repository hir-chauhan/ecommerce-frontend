import ForgotPasswordForm from "@/features/auth/components/forgot-password-form";

export const metadata = {
  title: "Forgot Password - E-Commerce Website",
  description: "Request a password reset link or OTP",
};

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-radial from-gray-50 to-gray-100 px-4 py-12">
      <ForgotPasswordForm />
    </main>
  );
}
