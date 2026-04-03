import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Award, Star, Trophy } from "lucide-react";

const iconComponents: Record<string, typeof Trophy> = { trophy: Trophy, award: Award, star: Star };

const Achievements = () => {
  const { data: items, isLoading } = useQuery({
    queryKey: ["achievements"],
    queryFn: async () => {
      const { data, error } = await supabase.from("achievements").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <Layout>
      <PageHeader title="إنجازات التطوع" subtitle="إنجازاتنا التي نفخر بها في مسيرة العمل التطوعي" />
      <div className="container mx-auto px-4 pb-16">
        {isLoading ? (
          <p className="text-center text-muted-foreground">جاري التحميل...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {items?.map((a) => {
              const Icon = iconComponents[a.icon || "trophy"] || Trophy;
              return (
                <div key={a.id} className="bg-card rounded-xl shadow-card p-6 text-center">
                  <Icon className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-foreground mb-2">{a.title}</h3>
                  <p className="text-sm text-muted-foreground">{a.description}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Achievements;
