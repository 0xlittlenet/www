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

const AdminPartnerships = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const qc = useQueryClient();
  const { data: items, isLoading } = useQuery({
    queryKey: ["partnerships"],
    queryFn: async () => {
      const { data, error } = await supabase.from("partnerships").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const [form, setForm] = useState<{ name: string; description: string; image_url: string } | null>(null);

  const addItem = useMutation({
    mutationFn: async (item: { name: string; description?: string; image_url?: string }) => {
      const { error } = await supabase.from("partnerships").insert(item);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["partnerships"] }); setForm(null); toast.success("تمت الإضافة"); },
  });

  const deleteItem = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("partnerships").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["partnerships"] }); toast.success("تم الحذف"); },
  });

  const updateItem = useMutation({
    mutationFn: async ({ id, ...data }: { id: string; name?: string; description?: string; image_url?: string | null }) => {
      const { error } = await supabase.from("partnerships").update(data).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["partnerships"] }); toast.success("تم التحديث"); },
  });

  if (authLoading || isLoading) return <Layout><div className="text-center py-20">جاري التحميل...</div></Layout>;
  if (!user || !isAdmin) return <Navigate to="/login" replace />;

  return (
    <Layout>
      <PageHeader title="إدارة الشراكات" />
      <div className="container mx-auto px-4 pb-16 max-w-3xl">
        <div className="space-y-4">
          {items?.map((p) => (
            <div key={p.id} className="bg-card rounded-xl shadow-card p-4 flex items-start gap-4">
              <ImageUpload currentUrl={p.image_url} folder="partnerships" onUpload={(url) => updateItem.mutate({ id: p.id, image_url: url })} onRemove={() => updateItem.mutate({ id: p.id, image_url: null })} />
              <div className="flex-1 space-y-2">
                <input defaultValue={p.name} onBlur={(e) => e.target.value !== p.name && updateItem.mutate({ id: p.id, name: e.target.value })} className="w-full px-3 py-1 rounded border border-input bg-background text-foreground text-sm" />
                <textarea defaultValue={p.description || ""} onBlur={(e) => updateItem.mutate({ id: p.id, description: e.target.value })} className="w-full px-3 py-1 rounded border border-input bg-background text-foreground text-sm resize-none" rows={2} />
              </div>
              <button onClick={() => deleteItem.mutate(p.id)} className="text-destructive hover:opacity-70"><Trash2 className="h-5 w-5" /></button>
            </div>
          ))}
        </div>
        {form ? (
          <div className="bg-card rounded-xl shadow-card p-6 mt-6 space-y-3">
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground" placeholder="اسم الشريك" />
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground resize-none" placeholder="الوصف" rows={3} />
            <ImageUpload folder="partnerships" onUpload={(url) => setForm({ ...form, image_url: url })} currentUrl={form.image_url || undefined} />
            <button onClick={() => addItem.mutate({ name: form.name, description: form.description, image_url: form.image_url || undefined })} className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-bold hover:opacity-90"><Save className="h-4 w-4 inline ml-2" />إضافة الشريك</button>
          </div>
        ) : (
          <button onClick={() => setForm({ name: "", description: "", image_url: "" })} className="w-full mt-6 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:opacity-90"><Plus className="h-5 w-5" />إضافة شريك جديد</button>
        )}
      </div>
    </Layout>
  );
};

export default AdminPartnerships;
