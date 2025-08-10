"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth/register";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await signUp(email, password);
      setSuccess("Kayıt başarılı! Lütfen e-posta adresinizi kontrol edin.");
      setTimeout(() => router.push("/auth/login"), 2000);
    } catch (err: any) {
      setError(err.message || "Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 border border-gray-700 rounded-xl p-8 w-full max-w-md shadow-xl"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Kayıt Ol</h2>
        <div className="mb-4">
          <label className="block text-gray-300 mb-1">E-posta</label>
          <input
            type="email"
            className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 text-white focus:outline-none"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-300 mb-1">Şifre</label>
          <input
            type="password"
            className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 text-white focus:outline-none"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <div className="mb-4 text-red-400 text-sm">{error}</div>}
        {success && <div className="mb-4 text-green-400 text-sm">{success}</div>}
        <Button type="submit" className="w-full bg-rose-500 hover:bg-rose-600 text-white" disabled={loading}>
          {loading ? "Kaydediliyor..." : "Kayıt Ol"}
        </Button>
        <div className="mt-6 text-center">
          <a href="/auth/login" className="text-gray-400 hover:text-white text-sm">Zaten hesabın var mı? Giriş yap</a>
        </div>
      </form>
    </div>
  );
}
