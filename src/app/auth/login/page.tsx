"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth/login";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await signIn(email, password);
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Giriş başarısız.");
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
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Giriş Yap</h2>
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
        <Button type="submit" className="w-full bg-rose-500 hover:bg-rose-600 text-white" disabled={loading}>
          {loading ? "Giriş Yapılıyor..." : "Giriş Yap"}
        </Button>
        <div className="mt-6 text-center">
          <a href="/auth/register" className="text-gray-400 hover:text-white text-sm">Hesabın yok mu? Kayıt ol</a>
        </div>
      </form>
    </div>
  );
}
