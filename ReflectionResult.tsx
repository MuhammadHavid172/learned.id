import { useRef } from "react";
import html2canvas from "html2canvas";
import { AnalysisResult } from "@/lib/reflectionAnalysis";
import { Button } from "@/components/ui/button";
import { RotateCcw, Download } from "lucide-react";

interface ReflectionResultProps {
  result: AnalysisResult;
  onRestart: () => void;
}

export function ReflectionResult({ result, onRestart }: ReflectionResultProps) {
  const resultRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
  if (!resultRef.current) return;

  try {
    const canvas = await html2canvas(resultRef.current, {
      backgroundColor: "#ffffffff", // putih bersih
      scale: 3,                   // 🔥 PALING PENTING (tajam)
      useCORS: true,
      logging: false,
      windowWidth: 1080,           // standar IG story
    });

    const link = document.createElement("a");
    link.download = "things-i-learned-the-hard-way.png";
    link.href = canvas.toDataURL("image/png", 1.0); // kualitas maksimal
    link.click();
  } catch (error) {
    console.error("Failed to generate image:", error);
  }
};


  const dimensionLabels = {
    investmentLevel: 'tingkat investasi emosional',
    emotionalBurden: 'beban emosional',
    selfCompassion: 'rasa sayang pada diri sendiri',
    readinessToHeal: 'kesiapan untuk melangkah',
  };

  return (
    <div className="reflection-container">
      <div className="reflection-card">
        {/* Header */}
        <div className="text-center mb-12 fade-in">
          <h1 className="text-lg sm:text-xl text-muted-foreground lowercase-text mb-2">
            things i learned the hard way
          </h1>
          <p className="text-sm text-reflection-text-soft lowercase-text">
            hasil refleksimu
          </p>
        </div>

        {/* Result Content */}
        <div
  ref={resultRef}
  className="space-y-8 slide-up p-6 sm:p-8 bg-card rounded-2xl text-black"
>
          {/* Dimensions */}
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(result.dimensions).map(([key, value]) => (
              <div key={key} className="text-center p-4 bg-background rounded-xl">
                <p className="text-xs text-muted-foreground lowercase-text mb-1">
                  {dimensionLabels[key as keyof typeof dimensionLabels]}
                </p>
                <p className="text-sm font-medium text-foreground lowercase-text">
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="pt-6 border-t border-border">
            <h2 className="text-xs text-muted-foreground lowercase-text mb-3">
              ringkasan
            </h2>
            <p className="text-foreground leading-relaxed lowercase-text text-sm sm:text-base">
              {result.summary}
            </p>
          </div>

          {/* Conclusion */}
          <div className="pt-6 border-t border-border">
            <h2 className="text-xs text-muted-foreground lowercase-text mb-3">
              kesimpulan
            </h2>
            <p className="text-foreground leading-relaxed lowercase-text text-sm sm:text-base">
              {result.conclusion}
            </p>
          </div>

          {/* Suggestion */}
          <div className="pt-6 border-t border-border">
            <h2 className="text-xs text-muted-foreground lowercase-text mb-3">
              saran reflektif
            </h2>
            <p className="text-foreground leading-relaxed lowercase-text text-sm sm:text-base">
              {result.suggestion}
            </p>
          </div>

          {/* Footer note */}
          <div className="pt-6 text-center">
            <p className="text-xs text-muted-foreground lowercase-text italic">
              ini bukan diagnosis, melainkan cerminan dari apa yang kamu rasakan saat ini.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <Button
            onClick={onRestart}
            variant="outline"
            className="w-full sm:w-auto lowercase-text gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            mulai lagi
          </Button>
          <Button
            onClick={handleDownload}
            className="w-full sm:w-auto lowercase-text gap-2"
          >
            <Download className="w-4 h-4" />
            simpan hasil
          </Button>
        </div>
      </div>
    </div>
  );
}
