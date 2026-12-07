"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, Upload, X, RefreshCw, ClipboardPaste } from "lucide-react";
import { fileToPayload, isImageFile, cameraErrorMessage } from "./photo";

const tab = (on) =>
  `flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-bold cursor-pointer transition ${
    on ? "border-[#1E7848] bg-[#E6F2EB] text-[#1E7848]" : "border-[#D4DDD2] bg-white text-[#132A1E] hover:bg-[#F6F8F5]"
  }`;
const ghost =
  "px-4 py-2 rounded-xl border border-[#D4DDD2] bg-[#F6F8F5] hover:bg-[#EDF2EB] text-xs font-bold text-[#132A1E] cursor-pointer";
const solid = "px-4 py-2 rounded-xl bg-[#1E7848] hover:bg-[#18633B] text-white text-xs font-bold cursor-pointer";

/**
 * Photo chooser for the garden scan: take a photo with the camera, or upload / drop / paste a saved one.
 * image: current { preview, base64, mimeType, name } or null.  onImage(payload|null).  onError(message).
 */
export default function PhotoInput({ image, onImage, onError }) {
  const [mode, setMode] = useState("upload"); // "camera" | "upload"
  const [facing, setFacing] = useState("environment");
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraMsg, setCameraMsg] = useState("");
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileRef = useRef(null);
  const nativeCamRef = useRef(null);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraOn(false);
  }, []);

  useEffect(() => stopCamera, [stopCamera]); // release camera on unmount

  const accept = useCallback(
    async (file, name) => {
      if (!isImageFile(file)) return onError?.("Please choose an image file (JPG, PNG, or WEBP).");
      setBusy(true);
      try {
        onImage(await fileToPayload(file, name));
        stopCamera();
      } catch (e) {
        onError?.(e.message || "Could not use that photo.");
      } finally {
        setBusy(false);
      }
    },
    [onImage, onError, stopCamera]
  );

  // Paste an image from the clipboard (Ctrl/Cmd+V) while the upload option is showing.
  useEffect(() => {
    if (mode !== "upload" || image) return;
    const onPaste = (e) => {
      const item = [...(e.clipboardData?.items || [])].find((i) => i.kind === "file" && i.type.startsWith("image/"));
      const file = item?.getAsFile();
      if (file) { e.preventDefault(); accept(file, "pasted-photo.png"); }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [mode, image, accept]);

  const startCamera = async (facingMode = facing) => {
    setCameraMsg("");
    stopCamera();
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraMsg("Live camera isn’t available in this browser (it needs HTTPS). Use your phone’s camera app below, or upload a saved photo.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: facingMode }, width: { ideal: 1920 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOn(true);
    } catch (err) {
      setCameraMsg(cameraErrorMessage(err));
    }
  };

  // attach the stream once the <video> exists
  useEffect(() => {
    if (cameraOn && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play?.().catch(() => {});
    }
  }, [cameraOn]);

  const capture = () => {
    const v = videoRef.current;
    if (!v || !v.videoWidth) return onError?.("The camera isn’t ready yet. Try again in a second.");
    const c = document.createElement("canvas");
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    c.getContext("2d").drawImage(v, 0, 0);
    c.toBlob(
      (blob) => blob && accept(new File([blob], `garden-${Date.now()}.jpg`, { type: "image/jpeg" })),
      "image/jpeg",
      0.9
    );
  };

  const choose = (m) => {
    setMode(m);
    setCameraMsg("");
    if (m === "camera") { if (!image) startCamera(); } else stopCamera();
  };

  const flip = () => {
    const next = facing === "environment" ? "user" : "environment";
    setFacing(next);
    startCamera(next);
  };

  const hiddenInputs = (
    <>
      <input ref={fileRef} data-testid="file-input" type="file" accept="image/*" className="hidden"
             onChange={(e) => { accept(e.target.files?.[0]); e.target.value = ""; }} />
      <input ref={nativeCamRef} data-testid="native-camera-input" type="file" accept="image/*" capture="environment" className="hidden"
             onChange={(e) => { accept(e.target.files?.[0]); e.target.value = ""; }} />
    </>
  );

  return (
    <div className="bg-white border border-[#E4EAE2] rounded-2xl p-5 space-y-4">
      {hiddenInputs}
      <div className="flex gap-3" role="tablist" aria-label="How to add a garden photo">
        <button type="button" role="tab" aria-selected={mode === "camera"} className={tab(mode === "camera")} onClick={() => choose("camera")}>
          <Camera className="w-4 h-4" /> Take a photo
        </button>
        <button type="button" role="tab" aria-selected={mode === "upload"} className={tab(mode === "upload")} onClick={() => choose("upload")}>
          <Upload className="w-4 h-4" /> Upload a saved photo
        </button>
      </div>

      {image ? (
        <div className="space-y-3 text-center">
          <img src={image.preview} alt="Garden photo preview" className="max-h-64 mx-auto rounded-xl object-cover" />
          <div className="text-xs font-semibold text-[#132A1E]">{image.name}</div>
          <div className="flex justify-center gap-2">
            <button type="button" className={ghost} onClick={() => { onImage(null); if (mode === "camera") startCamera(); }}>
              {mode === "camera" ? "Retake" : "Choose a different photo"}
            </button>
            <button type="button" className="px-4 py-2 text-xs font-semibold text-[#B43E2F] hover:underline cursor-pointer" onClick={() => onImage(null)}>
              Remove photo
            </button>
          </div>
        </div>
      ) : mode === "camera" ? (
        <div className="space-y-3">
          {cameraOn ? (
            <>
              <div className="relative rounded-xl overflow-hidden bg-black">
                <video ref={videoRef} playsInline muted autoPlay data-testid="camera-video" className="w-full max-h-[420px] object-cover" />
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <button type="button" className={solid} onClick={capture} disabled={busy}>
                  {busy ? "Saving…" : "Capture photo"}
                </button>
                <button type="button" className={ghost} onClick={flip}>
                  <RefreshCw className="w-3.5 h-3.5 inline mr-1" />Flip camera
                </button>
                <button type="button" className={ghost} onClick={stopCamera}>
                  <X className="w-3.5 h-3.5 inline mr-1" />Close camera
                </button>
              </div>
            </>
          ) : (
            <div className="text-center space-y-3 py-4">
              <p className="text-xs text-[#647469]">Point the camera at leaves, flowers, or border plants. Photos stay on your device until you analyze them.</p>
              <button type="button" className={solid} onClick={() => startCamera()}>Open camera</button>
            </div>
          )}
          {cameraMsg && <div role="alert" className="p-3 rounded-xl bg-[#FBEAE8] border border-[#F1C4BE] text-xs text-[#B43E2F]">{cameraMsg}</div>}
          <div className="text-center">
            <button type="button" className="text-xs font-semibold text-[#1E7848] hover:underline cursor-pointer"
                    onClick={() => nativeCamRef.current?.click()}>
              Use my phone’s camera app instead
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); accept(e.dataTransfer.files?.[0]); }}
          className={`border-2 border-dashed rounded-2xl p-6 text-center transition ${dragging ? "border-[#1E7848] bg-[#E6F2EB]/40" : "border-[#D4DDD2]"}`}
        >
          <div className="space-y-2.5 py-2">
            <div className="w-11 h-11 rounded-xl bg-[#E6F2EB] text-[#1E7848] flex items-center justify-center mx-auto">
              <Upload className="w-5 h-5" />
            </div>
            <div className="text-sm font-bold text-[#132A1E]">Drop a garden photo here, or browse</div>
            <p className="text-xs text-[#647469] flex items-center justify-center gap-1.5">
              <ClipboardPaste className="w-3.5 h-3.5" /> You can also paste an image with Ctrl/⌘ + V
            </p>
            <button type="button" className={ghost} onClick={() => fileRef.current?.click()} disabled={busy}>
              {busy ? "Loading…" : "Choose photo"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
