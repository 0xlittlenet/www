import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { UserCircle } from "lucide-react";

const Team = () => {
  const { data: members, isLoading } = useQuery({
    queryKey: ["team_members"],
    queryFn: async () => {
      const { data, error } = await supabase.from("team_members").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  return (
    <Layout>
      <PageHeader title="أعضاء الفريق" subtitle="فريق عمل متميز يسعى لخدمة المجتمع من خلال ثانوية بيش الثالثة" />
      <div className="container mx-auto px-4 pb-16">
        {isLoading ? (
          <p className="text-center text-muted-foreground">جاري التحميل...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {members?.map((m) => (
              <div key={m.id} className="bg-card rounded-xl shadow-card p-6 text-center">
                {m.image_url ? (
                  <img src={m.image_url} alt={m.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-4" />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                    <UserCircle className="h-12 w-12 text-primary" />
                  </div>
                )}
                <h3 className="text-lg font-bold text-foreground">{m.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{m.role}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Team;
