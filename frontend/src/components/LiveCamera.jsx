import { useEffect, useRef, useState } from 'react';

export default function LiveCamera({ value, onCapture, error }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [cameraError, setCameraError] = useState('');

  // Attach media stream once the video element is mounted
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  // Cleanup camera stream on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const startCamera = async () => {
    setCameraError('');
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      setStream(mediaStream);
    } catch (err) {
      setCameraError('Unable to access camera. Please allow camera permissions.');
      console.error(err);
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageDataUrl = canvas.toDataURL('image/jpeg', 0.9);
    onCapture(imageDataUrl);
    stopCamera();
  };

  const handleRetake = () => {
    onCapture('');
    startCamera();
  };

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 flex flex-col items-center justify-center min-h-60">
        {value ? (
          <img
            src={value}
            alt="Captured KYC selfie"
            className="w-full max-w-sm rounded-lg border border-slate-200 object-cover"
          />
        ) : stream ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full max-w-sm rounded-lg border border-slate-200 bg-black"
          />
        ) : (
          <p className="text-sm text-slate-500 text-center">
            Start the live camera feed and capture a clear photo of yourself.
          </p>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <div className="flex flex-wrap gap-2">
        {!stream && !value && (
          <button
            type="button"
            onClick={startCamera}
            className="px-4 py-2 text-sm font-medium bg-slate-800 hover:bg-slate-900 text-white rounded-lg cursor-pointer"
          >
            Start Live Camera
          </button>
        )}

        {stream && (
          <>
            <button
              type="button"
              onClick={capturePhoto}
              className="px-4 py-2 text-sm font-medium bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg cursor-pointer"
            >
              Capture Photo
            </button>
            <button
              type="button"
              onClick={stopCamera}
              className="px-4 py-2 text-sm font-medium bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
          </>
        )}

        {value && (
          <button
            type="button"
            onClick={handleRetake}
            className="px-4 py-2 text-sm font-medium bg-amber-500 hover:bg-amber-600 text-white rounded-lg cursor-pointer"
          >
            Retake Photo
          </button>
        )}
      </div>

      {cameraError && <p className="text-xs text-red-600">{cameraError}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}