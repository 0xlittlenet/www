import { useState, useRef } from "react";
import { Upload, X } from "lucide-react";
import { uploadImage } from "@/lib/storage";

interface Props {
  currentUrl?: string | null;
  folder: string;
  onUpload: (url: string) => void;
  onRemove?: () => void;
}

const ImageUpload = ({ currentUrl, folder, onUpload, onRemove }: Props) => {
  const [uploading, setUploading] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file, folder);
      onUpload(url);
    } catch (err) {
      console.error("Upload failed:", err);
    }
    setUploading(false);
  };

  return (
    <div className="space-y-2">
      {currentUrl && (
        <div className="relative inline-block">
          <img src={currentUrl} alt="" className="h-24 w-24 rounded-lg object-cover" />
          {onRemove && (
            <button onClick={onRemove} className="absolute -top-2 -left-2 bg-destructive text-destructive-foreground rounded-full p-0.5">
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      )}
      <input ref={ref} type="file" accept="image/*" onChange={handleChange} className="hidden" />
      <button
        type="button"
        onClick={() => ref.current?.click()}
        disabled={uploading}
        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-input text-sm font-medium text-foreground hover:bg-accent transition-colors disabled:opacity-50"
      >
        <Upload className="h-4 w-4" />
        {uploading ? "جاري الرفع..." : "اختر صورة"}
      </button>
    </div>
  );
};

export default ImageUpload;
