import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { useSiteSettings, useUpdateSetting } from "@/hooks/useSiteSettings";
import { toast } from "sonner";

const fields = [
  { key: "hero_title", label: "عنوان الصفحة الرئيسية" },
  { key: "hero_subtitle", label: "وصف الصفحة الرئيسية" },
  { key: "stat_volunteers", label: "عدد المتطوعين" },
  { key: "stat_activities", label: "عدد الأنشطة" },
  { key: "stat_hours", label: "ساعات التطوع" },
  { key: "whatsapp_number", label: "رقم الواتساب (مع رمز الدولة)" },
  { key: "contact_email", label: "البريد الإلكتروني" },
  { key: "contact_phone", label: "رقم الهاتف" },
  { key: "contact_address", label: "العنوان" },
];

const AdminSettings = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const { data: settings, isLoading } = useSiteSettings();
  const updateSetting = useUpdateSetting();
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    if (settings) setValues(settings);
  }, [settings]);

  if (authLoading || isLoading) return <Layout><div className="text-center py-20">جاري التحميل...</div></Layout>;
  if (!user || !isAdmin) return <Navigate to="/login" replace />;

  const handleSave = async () => {
    try {
      for (const f of fields) {
        if (values[f.key] !== settings?.[f.key]) {
          await updateSetting.mutateAsync({ key: f.key, value: values[f.key] || "" });
        }
      }
      toast.success("تم حفظ الإعدادات بنجاح");
    } catch {
      toast.error("حدث خطأ أثناء الحفظ");
    }
  };

  return (
    <Layout>
      <PageHeader title="إعدادات الصفحة الرئيسية" />
      <div className="container mx-auto px-4 pb-16 max-w-2xl">
        <div className="bg-card rounded-xl shadow-card p-8 space-y-4">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="block text-sm font-medium text-foreground mb-1">{f.label}</label>
              <input
                type="text"
                value={values[f.key] || ""}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring outline-none"
              />
            </div>
          ))}
          <button onClick={handleSave} className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:opacity-90 transition-opacity">
            حفظ التغييرات
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default AdminSettings;
