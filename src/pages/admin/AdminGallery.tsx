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

const AdminGallery = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const qc = useQueryClient();
  const { data: items, isLoading } = useQuery({
    queryKey: ["gallery_images"],
    queryFn: async () => {
      const { data, error } = await supabase.from("gallery_images").select("*").order("date", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const [form, setForm] = useState<{ title: string; description: string; date: string; image_url: string } | null>(null);

  const addItem = useMutation({
    mutationFn: async (item: { title?: string; description?: string; date?: string; image_url: string }) => {
      const { error } = await supabase.from("gallery_images").insert(item);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["gallery_images"] }); setForm(null); toast.success("تمت الإضافة"); },
  });

  const deleteItem = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("gallery_images").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["gallery_images"] }); toast.success("تم الحذف"); },
  });

  if (authLoading || isLoading) return <Layout><div className="text-center py-20">جاري التحميل...</div></Layout>;
  if (!user || !isAdmin) return <Navigate to="/login" replace />;

  return (
    <Layout>
      <PageHeader title="إدارة معرض الصور" />
      <div className="container mx-auto px-4 pb-16 max-w-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items?.map((img) => (
            <div key={img.id} className="bg-card rounded-xl shadow-card overflow-hidden">
              <img src={img.image_url} alt={img.title || ""} className="w-full h-40 object-cover" />
              <div className="p-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-foreground">{img.title || "بدون عنوان"}</p>
                  <p className="text-xs text-muted-foreground">{img.date || ""}</p>
                </div>
                <button onClick={() => deleteItem.mutate(img.id)} className="text-destructive hover:opacity-70"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
        {form ? (
          <div className="bg-card rounded-xl shadow-card p-6 mt-6 space-y-3">
            <ImageUpload folder="gallery" onUpload={(url) => setForm({ ...form, image_url: url })} currentUrl={form.image_url || undefined} />
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground" placeholder="عنوان الصورة" />
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground" />
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground resize-none" placeholder="وصف الصورة" rows={2} />
            <button
              disabled={!form.image_url}
              onClick={() => addItem.mutate({ title: form.title, description: form.description, date: form.date, image_url: form.image_url })}
              className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-bold hover:opacity-90 disabled:opacity-50">
              <Save className="h-4 w-4 inline ml-2" />إضافة الصورة
            </button>
          </div>
        ) : (
          <button onClick={() => setForm({ title: "", description: "", date: "", image_url: "" })} className="w-full mt-6 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:opacity-90"><Plus className="h-5 w-5" />إضافة صورة جديدة</button>
        )}
      </div>
    </Layout>
  );
};

export default AdminGallery;
