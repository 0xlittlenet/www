import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const Contact = () => {
  const { data: settings } = useSiteSettings();
  const whatsapp = settings?.whatsapp_number || "966503946218";

  return (
    <Layout>
      <PageHeader title="تواصل معنا" subtitle="نسعد بتواصلكم معنا للاستفسارات والاقتراحات" />
      <div className="container mx-auto px-4 pb-16">
        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card rounded-xl shadow-card p-6 text-center hover:shadow-elevated transition-shadow"
            >
              <MessageCircle className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-bold text-foreground">واتساب</p>
              <p className="text-sm text-muted-foreground">{settings?.contact_phone || "0503946218"}</p>
            </a>
            <div className="bg-card rounded-xl shadow-card p-6 text-center">
              <Mail className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-bold text-foreground">البريد</p>
              <p className="text-sm text-muted-foreground">{settings?.contact_email || "info@school.edu.sa"}</p>
            </div>
            <div className="bg-card rounded-xl shadow-card p-6 text-center">
              <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-bold text-foreground">الموقع</p>
              <p className="text-sm text-muted-foreground">{settings?.contact_address || "ثانوية بيش الثالثة"}</p>
            </div>
          </div>

          <div className="text-center">
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="h-6 w-6" />
              تواصل معنا عبر الواتساب
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
