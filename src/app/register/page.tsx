import RegisterForm from "@/features/auth/components/register-form";

export const metadata = {
  title: "Register - E-Commerce Website",
  description: "Create a new buyer or vendor account",
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-radial from-gray-50 to-gray-100 px-4 py-12">
      <RegisterForm />
    </main>
  );
}
