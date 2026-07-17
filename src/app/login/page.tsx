import LoginForm from "@/features/auth/components/login-form";

export const metadata = {
  title: "Sign In - E-Commerce Website",
  description: "Log in to your account",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-radial from-gray-50 to-gray-100 px-4 py-12">
      <LoginForm />
    </main>
  );
}
