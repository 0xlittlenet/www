import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, LogIn, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "الرئيسية", path: "/" },
  { label: "مبادرات التطوعية", path: "/activities" },
  { label: "معرض الصور", path: "/gallery" },
  { label: "إنجازات التطوع", path: "/achievements" },
  { label: "أعضاء الفريق", path: "/team" },
  { label: "الشراكات المجتمعية", path: "/partnerships" },
  { label: "عن المبادرة", path: "/about" },
  { label: "تواصل معنا", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user, isAdmin, signOut } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="التطوع المدرسي" className="h-10 w-10" />
          <span className="text-lg font-bold text-primary">التطوع المدرسي</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-accent"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {user && isAdmin ? (
          <div className="hidden lg:flex items-center gap-2">
            <Link to="/admin" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
              لوحة التحكم
            </Link>
            <button onClick={signOut} className="flex items-center gap-1 px-3 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-accent transition-colors">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <Link to="/login" className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-accent transition-colors">
            <LogIn className="h-4 w-4" />
            دخول المشرف
          </Link>
        )}

        <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-card border-b border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-accent"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user && isAdmin ? (
              <>
                <Link to="/admin" onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground">لوحة التحكم</Link>
                <button onClick={() => { signOut(); setOpen(false); }} className="px-4 py-2 rounded-lg text-sm font-medium text-destructive text-right">تسجيل خروج</button>
              </>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-accent">دخول المشرف</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
