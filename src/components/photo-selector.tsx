"use client";

import type React from "react";
import { useState, useRef, useId } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Camera, X } from "lucide-react";

type Status = "idle" | "processing" | "error";

interface UserPhoto {
  id: string;
  url: string;
}

interface PhotoSelectorProps {
  onImageSelect: (imageUrl: string) => void;
  clothingImageUrl: string;
}

// --- API SIMULATION ---
async function processPhotoOnServer(
  photo: UserPhoto,
  clothingImageUrl: string
): Promise<{ processedImageUrl: string }> {

  const payload = {
    personPhotoId: photo.id, 
    clothingImageUrl: clothingImageUrl,
  };

  const response = await fetch("/api/virtual-tryon", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to process photo.");
  }

  return response.json();
}

export function PhotoSelector({ onImageSelect, clothingImageUrl }: PhotoSelectorProps) {
  const [userPhotos, setUserPhotos] = useState<UserPhoto[]>([
    { id: "person-style-1", url: "/ravi-1.jpeg" },
    { id: "person-style-2", url: "/ravi-2.jpeg" },
  ]);

  const [status, setStatus] = useState<Status>("idle");
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoClick = async (photo: UserPhoto) => {
    setSelectedPhotoId(photo.id);
    setStatus("processing");
    setErrorMessage("");

    try {
      const result = await processPhotoOnServer(photo, clothingImageUrl);
      onImageSelect(result.processedImageUrl);
      setStatus("idle");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "An unknown error occurred.");
    } finally {
      setSelectedPhotoId(null);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const newPhoto: UserPhoto = {
        id: `local-${Date.now()}`,
        url: e.target?.result as string,
      };
      setUserPhotos((prevPhotos) => [...prevPhotos, newPhoto]);
    };
    reader.readAsDataURL(file);
  };

  const handleCameraCapture = () => {
    const newPhoto: UserPhoto = {
      id: `camera-${Date.now()}`,
      url: `/placeholder.svg?text=camera`,
    };
    setUserPhotos((prevPhotos) => [...prevPhotos, newPhoto]);
  };

  const handleRemovePhoto = (idToRemove: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setUserPhotos((prevPhotos) => prevPhotos.filter((photo) => photo.id !== idToRemove));
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-gray-700">Try with your photos</h3>
      <div className="flex items-center gap-4 overflow-x-auto pb-2">
        {userPhotos.map((photo) => (
          <div key={photo.id} className="flex-shrink-0 relative group">
            <button
              onClick={() => handlePhotoClick(photo)}
              disabled={status === "processing"}
              className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200
                ${selectedPhotoId === photo.id ? "border-blue-500 opacity-50" : "border-gray-200 hover:border-gray-300"}
                ${status === "processing" ? "cursor-not-allowed" : "cursor-pointer"}`}
            >
              <img
                src={photo.url}
                alt={`User photo ${photo.id}`}
                className="w-full h-full object-contain"
              />
            </button>
            <button
              onClick={(e) => handleRemovePhoto(photo.id, e)}
              className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
              aria-label="Remove photo"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
        
        <div className="flex-shrink-0">
          <Button
            variant="outline"
            size="sm"
            className="w-20 h-20 rounded-lg border-2 border-dashed"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Upload a photo from your device"
          >
            <Plus className="w-8 h-8" />
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>

        <Button
          variant="outline"
          size="sm"

          className="flex-shrink-0 w-20 h-20 rounded-lg"
          onClick={handleCameraCapture}
          aria-label="Capture a photo with camera"
        >
          <Camera className="w-8 h-8" />
        </Button>
      </div>

      <div className="h-4 text-xs">
        {status === "processing" && <p className="text-blue-600 animate-pulse">Processing your photo...</p>}
        {status === "error" && <p className="text-red-600">{errorMessage}</p>}
      </div>
    </div>
  );
}