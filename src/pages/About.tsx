import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Heart, Eye, Target } from "lucide-react";

const cards = [
  { icon: Target, title: "رسالتنا", text: "تعزيز ثقافة التطوع والمسؤولية المجتمعية لدى الطلاب" },
  { icon: Eye, title: "رؤيتنا", text: "مجتمع مدرسي فاعل ومؤثر في خدمة الوطن والمجتمع" },
  { icon: Heart, title: "قيمنا", text: "العطاء، التعاون، الإيجابية، المبادرة، والمسؤولية" },
];

const About = () => (
  <Layout>
    <PageHeader title="عن المبادرة" subtitle="التطوع المدرسي - ثانوية بيش الثالثة" />
    <div className="container mx-auto px-4 pb-16">
      <div className="max-w-3xl mx-auto bg-card rounded-xl shadow-card p-8 mb-10">
        <p className="text-foreground leading-8 text-center">
          مبادرة العطاء التطوعي هي مبادرة مدرسية تهدف إلى غرس ثقافة التطوع والعمل الخيري في نفوس الطلاب.
          نسعى من خلال أنشطتنا المتنوعة إلى خدمة المجتمع المحلي وتطوير مهارات الطلاب القيادية والاجتماعية.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {cards.map((c) => (
          <div key={c.title} className="bg-card rounded-xl shadow-card p-6 text-center">
            <c.icon className="h-10 w-10 text-primary mx-auto mb-3" />
            <h3 className="text-lg font-bold text-foreground mb-2">{c.title}</h3>
            <p className="text-sm text-muted-foreground">{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  </Layout>
);

export default About;
