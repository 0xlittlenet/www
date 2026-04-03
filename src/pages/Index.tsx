import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import heroMain from "@/assets/hero-main.jpg";

const Index = () => {
  const { data: settings } = useSiteSettings();
  const { data: activities } = useQuery({
    queryKey: ["activities"],
    queryFn: async () => {
      const { data, error } = await supabase.from("activities").select("*").order("date", { ascending: false }).limit(6);
      if (error) throw error;
      return data;
    },
  });

  return (
    <Layout>
      {/* Hero with uploaded image */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <img src={heroMain} alt="مبادرة العطاء التطوعي" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold text-primary-foreground mb-4 animate-fade-in-up">
            {settings?.hero_title || "معاً نصنع الفرق"}
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8" style={{ animationDelay: "0.2s" }}>
            {settings?.hero_subtitle || "مبادرة تطوعية مدرسية تهدف لخدمة المجتمع وتعزيز قيم العطاء والمسؤولية لدى الطلاب"}
          </p>
          <Link to="/activities" className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-6 py-3 rounded-lg font-bold hover:opacity-90 transition-opacity">
            مبادراتنا التطوعية
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* مبادراتنا التطوعية */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-foreground mb-10">مبادراتنا التطوعية</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {activities?.map((a) => (
            <div key={a.id} className="bg-card rounded-xl shadow-card overflow-hidden hover:shadow-elevated transition-shadow">
              {a.image_url && <img src={a.image_url} alt={a.title} className="w-full h-48 object-cover" loading="lazy" />}
              <div className="p-5">
                <span className="text-xs text-muted-foreground">{a.date}</span>
                <h3 className="text-lg font-bold text-foreground mt-1">{a.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{a.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/activities" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
            عرض جميع المبادرات
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
