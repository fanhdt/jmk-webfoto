import RegisterForm from "@/components/organisms/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-neutral-950 via-neutral-900 to-neutral-950 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size[24px_24px]"></div>

      {/* Content */}
      <div className="relative z-10 w-full mt-28">
        <RegisterForm />
      </div>
    </main>
  );
}
