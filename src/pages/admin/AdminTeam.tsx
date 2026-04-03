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

const AdminTeam = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const qc = useQueryClient();
  const { data: members, isLoading } = useQuery({
    queryKey: ["team_members"],
    queryFn: async () => {
      const { data, error } = await supabase.from("team_members").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const [editItem, setEditItem] = useState<{ name: string; role: string; image_url: string } | null>(null);

  const addMember = useMutation({
    mutationFn: async (m: { name: string; role: string; image_url?: string }) => {
      const { error } = await supabase.from("team_members").insert({ ...m, sort_order: (members?.length || 0) + 1 });
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["team_members"] }); setEditItem(null); toast.success("تمت الإضافة"); },
  });

  const deleteMember = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("team_members").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["team_members"] }); toast.success("تم الحذف"); },
  });

  const updateMember = useMutation({
    mutationFn: async ({ id, ...data }: { id: string; name?: string; role?: string; image_url?: string | null }) => {
      const { error } = await supabase.from("team_members").update(data).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["team_members"] }); toast.success("تم التحديث"); },
  });

  if (authLoading || isLoading) return <Layout><div className="text-center py-20">جاري التحميل...</div></Layout>;
  if (!user || !isAdmin) return <Navigate to="/login" replace />;

  return (
    <Layout>
      <PageHeader title="إدارة أعضاء الفريق" />
      <div className="container mx-auto px-4 pb-16 max-w-3xl">
        <div className="space-y-4">
          {members?.map((m) => (
            <div key={m.id} className="bg-card rounded-xl shadow-card p-4 flex items-center gap-4">
              <div className="flex-shrink-0">
                <ImageUpload
                  currentUrl={m.image_url}
                  folder="team"
                  onUpload={(url) => updateMember.mutate({ id: m.id, image_url: url })}
                  onRemove={() => updateMember.mutate({ id: m.id, image_url: null })}
                />
              </div>
              <div className="flex-1 space-y-2">
                <input
                  defaultValue={m.name}
                  onBlur={(e) => e.target.value !== m.name && updateMember.mutate({ id: m.id, name: e.target.value })}
                  className="w-full px-3 py-1 rounded border border-input bg-background text-foreground text-sm"
                  placeholder="الاسم"
                />
                <input
                  defaultValue={m.role}
                  onBlur={(e) => e.target.value !== m.role && updateMember.mutate({ id: m.id, role: e.target.value })}
                  className="w-full px-3 py-1 rounded border border-input bg-background text-foreground text-sm"
                  placeholder="الدور"
                />
              </div>
              <button onClick={() => deleteMember.mutate(m.id)} className="text-destructive hover:opacity-70">
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>

        {editItem ? (
          <div className="bg-card rounded-xl shadow-card p-6 mt-6 space-y-3">
            <input value={editItem.name} onChange={(e) => setEditItem({ ...editItem, name: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground" placeholder="الاسم" />
            <input value={editItem.role} onChange={(e) => setEditItem({ ...editItem, role: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground" placeholder="الدور" />
            <ImageUpload folder="team" onUpload={(url) => setEditItem({ ...editItem, image_url: url })} currentUrl={editItem.image_url || undefined} />
            <button onClick={() => addMember.mutate({ name: editItem.name, role: editItem.role, image_url: editItem.image_url || undefined })}
              className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-bold hover:opacity-90">
              <Save className="h-4 w-4 inline ml-2" />إضافة العضو
            </button>
          </div>
        ) : (
          <button onClick={() => setEditItem({ name: "", role: "", image_url: "" })}
            className="w-full mt-6 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:opacity-90">
            <Plus className="h-5 w-5" />إضافة عضو جديد
          </button>
        )}
      </div>
    </Layout>
  );
};

export default AdminTeam;
