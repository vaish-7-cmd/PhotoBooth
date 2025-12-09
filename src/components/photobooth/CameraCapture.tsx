import { useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Camera, Upload, X } from "lucide-react";
import { toast } from "sonner";

interface CameraCaptureProps {
  onCapture: (imageData: string) => void;
  totalPhotos: number;
  currentPhotoCount: number;
}

export const CameraCapture = ({ onCapture, totalPhotos, currentPhotoCount }: CameraCaptureProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
        setIsCameraActive(true);
        toast.success("Camera started!");
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
      toast.error("Could not access camera. Please check permissions.");
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
      setIsCameraActive(false);
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    }
  }, [stream]);

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(video, 0, 0);
      const imageData = canvas.toDataURL("image/png");
      onCapture(imageData);
      toast.success(`Photo ${currentPhotoCount + 1}/${totalPhotos} captured!`);
    }
  }, [onCapture, currentPhotoCount, totalPhotos]);

  const handleFileUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const imageData = e.target?.result as string;
          onCapture(imageData);
          toast.success(`Photo ${currentPhotoCount + 1}/${totalPhotos} uploaded!`);
        };
        reader.readAsDataURL(file);
      }
    },
    [onCapture, currentPhotoCount, totalPhotos]
  );

  return (
    <div className="space-y-4">
      <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover ${!isCameraActive ? "hidden" : ""}`}
        />
        {!isCameraActive && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Camera className="w-16 h-16 text-muted-foreground" />
          </div>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />

      <div className="flex gap-3">
        {!isCameraActive ? (
          <Button onClick={startCamera} className="flex-1" size="lg">
            <Camera className="w-5 h-5 mr-2" />
            Start Camera
          </Button>
        ) : (
          <>
            <Button onClick={capturePhoto} className="flex-1" size="lg">
              <Camera className="w-5 h-5 mr-2" />
              Capture ({currentPhotoCount}/{totalPhotos})
            </Button>
            <Button onClick={stopCamera} variant="destructive" size="lg">
              <X className="w-5 h-5" />
            </Button>
          </>
        )}
        <Button
          onClick={() => fileInputRef.current?.click()}
          variant="secondary"
          size="lg"
        >
          <Upload className="w-5 h-5 mr-2" />
          Upload
        </Button>
      </div>
    </div>
  );
};
