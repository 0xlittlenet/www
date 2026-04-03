import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

const Activities = () => {
  const { data: activities, isLoading } = useQuery({
    queryKey: ["activities"],
    queryFn: async () => {
      const { data, error } = await supabase.from("activities").select("*").order("date", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <Layout>
      <PageHeader title="مبادرات التطوعية" subtitle="نفخر بتقديم مجموعة متنوعة من المبادرات التطوعية التي يشارك فيها طلابنا بحماس" />
      <div className="container mx-auto px-4 pb-16">
        {isLoading ? (
          <p className="text-center text-muted-foreground">جاري التحميل...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {activities?.map((a) => (
              <div key={a.id} className="bg-card rounded-xl shadow-card overflow-hidden hover:shadow-elevated transition-shadow">
                {a.image_url && <img src={a.image_url} alt={a.title} className="w-full h-56 object-cover" loading="lazy" />}
                <div className="p-5">
                  <span className="text-xs text-muted-foreground">{a.date}</span>
                  <h3 className="text-lg font-bold text-foreground mt-1">{a.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{a.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Activities;
