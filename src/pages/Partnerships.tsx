import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Handshake } from "lucide-react";

const Partnerships = () => {
  const { data: items, isLoading } = useQuery({
    queryKey: ["partnerships"],
    queryFn: async () => {
      const { data, error } = await supabase.from("partnerships").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <Layout>
      <PageHeader title="الشراكات المجتمعية" subtitle="شراكاتنا مع مؤسسات المجتمع لتحقيق أهداف المبادرة" />
      <div className="container mx-auto px-4 pb-16">
        {isLoading ? (
          <p className="text-center text-muted-foreground">جاري التحميل...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {items?.map((p) => (
              <div key={p.id} className="bg-card rounded-xl shadow-card p-6 text-center">
                {p.image_url ? (
                  <img src={p.image_url} alt={p.name} className="h-16 w-16 rounded-full object-cover mx-auto mb-3" />
                ) : (
                  <Handshake className="h-10 w-10 text-primary mx-auto mb-3" />
                )}
                <h3 className="text-lg font-bold text-foreground mb-2">{p.name}</h3>
                <p className="text-sm text-muted-foreground">{p.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Partnerships;
