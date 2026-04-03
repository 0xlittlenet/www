import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import Layout from "@/components/Layout";
import { LogIn } from "lucide-react";

const ADMIN_EMAIL = "admin@volunteerhub.app";

const AdminLogin = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    // Try sign in first
    let result = await signIn(ADMIN_EMAIL, password);
    
    // If user doesn't exist, create account
    if (result.error && result.error.includes("Invalid login")) {
      result = await signUp(ADMIN_EMAIL, password);
    }
    
    setLoading(false);
    if (result.error) {
      setError("كلمة المرور غير صحيحة");
    } else {
      navigate("/admin");
    }
  };

  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="bg-card rounded-xl shadow-elevated p-8 w-full max-w-md">
          <div className="text-center mb-6">
            <LogIn className="h-12 w-12 text-primary mx-auto mb-3" />
            <h1 className="text-2xl font-bold text-foreground">دخول المشرف</h1>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">كلمة المرور</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring outline-none"
                placeholder="أدخل كلمة المرور"
              />
            </div>
            {error && <p className="text-destructive text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? "جاري..." : "تسجيل الدخول"}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default AdminLogin;
