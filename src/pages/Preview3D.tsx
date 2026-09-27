import Tesseract from "../components/ui/tesseract";

export default function Preview3D() {
  return (
    <main className="min-h-screen bg-paper flex items-center justify-center p-8 md:p-12">
      <div className="w-full max-w-[420px] aspect-square border border-rule rounded-2xl shadow-sm overflow-hidden bg-paper">
        <div className="w-full h-full">
          <Tesseract />
        </div>
      </div>
    </main>
  );
}
