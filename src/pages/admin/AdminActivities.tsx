import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import ImageUpload from "@/components/ImageUpload";
import { Trash2, Plus, Save } from "lucide-react";
import { toast } from "sonner";

const AdminActivities = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const qc = useQueryClient();
  const { data: items, isLoading } = useQuery({
    queryKey: ["activities"],
    queryFn: async () => {
      const { data, error } = await supabase.from("activities").select("*").order("date", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const [form, setForm] = useState<{ title: string; description: string; date: string; image_url: string } | null>(null);

  const addItem = useMutation({
    mutationFn: async (item: { title: string; description?: string; date?: string; image_url?: string }) => {
      const { error } = await supabase.from("activities").insert(item);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["activities"] }); setForm(null); toast.success("تمت الإضافة"); },
  });

  const deleteItem = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("activities").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["activities"] }); toast.success("تم الحذف"); },
  });

  const updateItem = useMutation({
    mutationFn: async ({ id, ...data }: { id: string; title?: string; description?: string; date?: string; image_url?: string | null }) => {
      const { error } = await supabase.from("activities").update(data).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["activities"] }); toast.success("تم التحديث"); },
  });

  if (authLoading || isLoading) return <Layout><div className="text-center py-20">جاري التحميل...</div></Layout>;
  if (!user || !isAdmin) return <Navigate to="/login" replace />;

  return (
    <Layout>
      <PageHeader title="إدارة المبادرات" />
      <div className="container mx-auto px-4 pb-16 max-w-3xl">
        <div className="space-y-4">
          {items?.map((a) => (
            <div key={a.id} className="bg-card rounded-xl shadow-card p-4 space-y-2">
              <div className="flex items-start gap-4">
                <ImageUpload currentUrl={a.image_url} folder="activities" onUpload={(url) => updateItem.mutate({ id: a.id, image_url: url })} onRemove={() => updateItem.mutate({ id: a.id, image_url: null })} />
                <div className="flex-1 space-y-2">
                  <input defaultValue={a.title} onBlur={(e) => e.target.value !== a.title && updateItem.mutate({ id: a.id, title: e.target.value })} className="w-full px-3 py-1 rounded border border-input bg-background text-foreground text-sm" />
                  <input type="date" defaultValue={a.date || ""} onBlur={(e) => updateItem.mutate({ id: a.id, date: e.target.value })} className="w-full px-3 py-1 rounded border border-input bg-background text-foreground text-sm" />
                  <textarea defaultValue={a.description || ""} onBlur={(e) => updateItem.mutate({ id: a.id, description: e.target.value })} className="w-full px-3 py-1 rounded border border-input bg-background text-foreground text-sm resize-none" rows={2} />
                </div>
                <button onClick={() => deleteItem.mutate(a.id)} className="text-destructive hover:opacity-70"><Trash2 className="h-5 w-5" /></button>
              </div>
            </div>
          ))}
        </div>
        {form ? (
          <div className="bg-card rounded-xl shadow-card p-6 mt-6 space-y-3">
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground" placeholder="عنوان المبادرة" />
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground" />
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground resize-none" placeholder="الوصف" rows={3} />
            <ImageUpload folder="activities" onUpload={(url) => setForm({ ...form, image_url: url })} currentUrl={form.image_url || undefined} />
            <button onClick={() => addItem.mutate({ title: form.title, description: form.description, date: form.date, image_url: form.image_url || undefined })} className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-bold hover:opacity-90"><Save className="h-4 w-4 inline ml-2" />إضافة المبادرة</button>
          </div>
        ) : (
          <button onClick={() => setForm({ title: "", description: "", date: "", image_url: "" })} className="w-full mt-6 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:opacity-90"><Plus className="h-5 w-5" />إضافة مبادرة جديدة</button>
        )}
      </div>
    </Layout>
  );
};

export default AdminActivities;
