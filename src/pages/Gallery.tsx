import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";

const Gallery = () => {
  const { data: images, isLoading } = useQuery({
    queryKey: ["gallery_images"],
    queryFn: async () => {
      const { data, error } = await supabase.from("gallery_images").select("*").order("date", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <Layout>
      <PageHeader title="معرض الصور" subtitle="لقطات من أنشطتنا التطوعية وأعمالنا المجتمعية" />
      <div className="container mx-auto px-4 pb-16">
        {isLoading ? (
          <p className="text-center text-muted-foreground">جاري التحميل...</p>
        ) : !images?.length ? (
          <p className="text-center text-muted-foreground">لا توجد صور حالياً</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {images.map((img) => (
              <div key={img.id} className="bg-card rounded-xl shadow-card overflow-hidden hover:shadow-elevated transition-shadow">
                <img src={img.image_url} alt={img.title || ""} className="w-full h-56 object-cover" loading="lazy" />
                <div className="p-4">
                  {img.title && <h3 className="text-sm font-bold text-foreground">{img.title}</h3>}
                  {img.description && <p className="text-xs text-muted-foreground mt-1">{img.description}</p>}
                  {img.date && <p className="text-xs text-muted-foreground mt-1">{img.date}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Gallery;
