import ResetPasswordForm from "@/features/auth/components/reset-password-form";

export const metadata = {
  title: "Reset Password - E-Commerce Website",
  description: "Reset your password with OTP",
};

export default function ResetPasswordPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-radial from-gray-50 to-gray-100 px-4 py-12">
      <ResetPasswordForm />
    </main>
  );
}
