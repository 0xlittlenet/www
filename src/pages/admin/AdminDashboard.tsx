import { useAuth } from "@/hooks/useAuth";
import { Navigate, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Users, Image, Award, Handshake, Settings, FileText, LogOut } from "lucide-react";

const sections = [
  { label: "الصفحة الرئيسية", path: "/admin/settings", icon: Settings },
  { label: "المبادرات", path: "/admin/activities", icon: FileText },
  { label: "أعضاء الفريق", path: "/admin/team", icon: Users },
  { label: "معرض الصور", path: "/admin/gallery", icon: Image },
  { label: "الإنجازات", path: "/admin/achievements", icon: Award },
  { label: "الشراكات", path: "/admin/partnerships", icon: Handshake },
];

const AdminDashboard = () => {
  const { user, isAdmin, loading, signOut } = useAuth();

  if (loading) return <Layout><div className="text-center py-20">جاري التحميل...</div></Layout>;
  if (!user || !isAdmin) return <Navigate to="/login" replace />;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">لوحة التحكم</h1>
          <button onClick={signOut} className="flex items-center gap-2 text-destructive hover:opacity-80 font-medium">
            <LogOut className="h-4 w-4" />
            تسجيل خروج
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sections.map((s) => (
            <Link key={s.path} to={s.path} className="bg-card rounded-xl shadow-card p-6 text-center hover:shadow-elevated transition-shadow">
              <s.icon className="h-10 w-10 text-primary mx-auto mb-3" />
              <h3 className="text-lg font-bold text-foreground">{s.label}</h3>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
