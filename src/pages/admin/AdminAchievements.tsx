import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Trash2, Plus, Save } from "lucide-react";
import { toast } from "sonner";

const AdminAchievements = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const qc = useQueryClient();
  const { data: items, isLoading } = useQuery({
    queryKey: ["achievements"],
    queryFn: async () => {
      const { data, error } = await supabase.from("achievements").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const [form, setForm] = useState<{ title: string; description: string; icon: string } | null>(null);

  const addItem = useMutation({
    mutationFn: async (item: { title: string; description?: string; icon?: string }) => {
      const { error } = await supabase.from("achievements").insert(item);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["achievements"] }); setForm(null); toast.success("تمت الإضافة"); },
  });

  const deleteItem = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("achievements").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["achievements"] }); toast.success("تم الحذف"); },
  });

  const updateItem = useMutation({
    mutationFn: async ({ id, ...data }: { id: string; title?: string; description?: string }) => {
      const { error } = await supabase.from("achievements").update(data).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["achievements"] }); toast.success("تم التحديث"); },
  });

  if (authLoading || isLoading) return <Layout><div className="text-center py-20">جاري التحميل...</div></Layout>;
  if (!user || !isAdmin) return <Navigate to="/login" replace />;

  return (
    <Layout>
      <PageHeader title="إدارة الإنجازات" />
      <div className="container mx-auto px-4 pb-16 max-w-3xl">
        <div className="space-y-4">
          {items?.map((a) => (
            <div key={a.id} className="bg-card rounded-xl shadow-card p-4 flex items-center gap-4">
              <div className="flex-1 space-y-2">
                <input defaultValue={a.title} onBlur={(e) => e.target.value !== a.title && updateItem.mutate({ id: a.id, title: e.target.value })} className="w-full px-3 py-1 rounded border border-input bg-background text-foreground text-sm" />
                <textarea defaultValue={a.description || ""} onBlur={(e) => updateItem.mutate({ id: a.id, description: e.target.value })} className="w-full px-3 py-1 rounded border border-input bg-background text-foreground text-sm resize-none" rows={2} />
              </div>
              <button onClick={() => deleteItem.mutate(a.id)} className="text-destructive hover:opacity-70"><Trash2 className="h-5 w-5" /></button>
            </div>
          ))}
        </div>
        {form ? (
          <div className="bg-card rounded-xl shadow-card p-6 mt-6 space-y-3">
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground" placeholder="عنوان الإنجاز" />
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground resize-none" placeholder="الوصف" rows={3} />
            <button onClick={() => addItem.mutate({ title: form.title, description: form.description, icon: "trophy" })} className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-bold hover:opacity-90"><Save className="h-4 w-4 inline ml-2" />إضافة الإنجاز</button>
          </div>
        ) : (
          <button onClick={() => setForm({ title: "", description: "", icon: "trophy" })} className="w-full mt-6 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:opacity-90"><Plus className="h-5 w-5" />إضافة إنجاز جديد</button>
        )}
      </div>
    </Layout>
  );
};

export default AdminAchievements;
