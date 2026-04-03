import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground py-10 mt-16">
    <div className="container mx-auto px-4 text-center">
      <p className="text-lg font-bold mb-2">التطوع المدرسي - ثانوية بيش الثالثة</p>
      <p className="text-sm opacity-80">مبادرة العطاء التطوعي © {new Date().getFullYear()}</p>
      <div className="flex justify-center gap-6 mt-4 text-sm opacity-80">
        <Link to="/about" className="hover:opacity-100 transition-opacity">عن المبادرة</Link>
        <Link to="/contact" className="hover:opacity-100 transition-opacity">تواصل معنا</Link>
        <Link to="/activities" className="hover:opacity-100 transition-opacity">المبادرات</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
