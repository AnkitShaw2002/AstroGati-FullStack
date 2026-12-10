"use client";

import Image from "next/image";
import { useEffect, useMemo } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import type { Entity } from "@/features/typescript/admin.type";

type ImageValue = { id: string; url: string };

function imageValue(value: unknown, index: number): ImageValue | null {
  if (typeof value === "string") return /^https?:\/\//i.test(value) ? { id: `image-${index}`, url: value } : null;
  if (!value || typeof value !== "object") return null;
  const image = value as Entity;
  const url = String(image.url ?? "");
  if (!/^https?:\/\//i.test(url)) return null;
  return { id: String(image._id ?? image.id ?? `image-${index}`), url };
}

export default function GemstoneImageFields({
  gemstone,
  mainImageFile,
  galleryFiles,
  onMainImageChange,
  onGalleryChange,
  onDeleteMainImage,
  onDeleteGalleryImage,
  imageError,
  isDeleting,
}: {
  gemstone?: Entity | null;
  mainImageFile: File | null;
  galleryFiles: File[];
  onMainImageChange: (file: File | null) => void;
  onGalleryChange: (files: File[]) => void;
  onDeleteMainImage: () => void;
  onDeleteGalleryImage: (imageId: string) => void;
  imageError?: string;
  isDeleting: boolean;
}) {
  const mainPreview = useMemo(() => mainImageFile ? URL.createObjectURL(mainImageFile) : "", [mainImageFile]);
  const galleryPreviews = useMemo(() => galleryFiles.map((file) => URL.createObjectURL(file)), [galleryFiles]);
  const currentImage = imageValue(gemstone?.image, 0);
  const currentGallery = Array.isArray(gemstone?.gallery)
    ? gemstone.gallery.map(imageValue).filter((image): image is ImageValue => Boolean(image))
    : [];

  useEffect(() => {
    return () => {
      if (mainPreview) URL.revokeObjectURL(mainPreview);
      galleryPreviews.forEach(URL.revokeObjectURL);
    };
  }, [mainPreview, galleryPreviews]);

  return <div className="space-y-5 sm:col-span-2">
    <div>
      <label htmlFor="gemstone-main-image" className="mb-2 block text-sm font-medium">Main image <span className="text-red-600">*</span></label>
      <label htmlFor="gemstone-main-image" className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-600 hover:border-[#ad8841] dark:border-slate-700 dark:text-slate-300">
        <ImagePlus className="h-5 w-5 text-[#ad8841]" />
        <span className="min-w-0 flex-1 truncate">{mainImageFile?.name ?? "Select one image file"}</span>
        <span className="shrink-0 rounded-lg bg-[#ad8841] px-3 py-2 text-xs font-semibold text-white">Choose image</span>
      </label>
      <p className="mt-1 text-xs text-slate-500">The image uploads to Cloudinary when you save the gemstone.</p>
      <input id="gemstone-main-image" type="file" accept="image/*" className="sr-only" onChange={(event) => onMainImageChange(event.target.files?.[0] ?? null)} />
      {imageError && <p role="alert" className="mt-1 text-xs text-red-600">{imageError}</p>}
      {(mainPreview || currentImage) && <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700">
        <Image src={mainPreview || currentImage!.url} alt="Gemstone main image preview" width={72} height={72} unoptimized className="h-18 w-18 rounded-lg object-cover" />
        <span className="min-w-0 flex-1 truncate text-xs text-slate-500">{mainImageFile ? "New image selected" : "Current main image"}</span>
        {currentImage && gemstone && <button type="button" disabled={isDeleting} onClick={onDeleteMainImage} className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-2 text-xs text-red-600 hover:bg-red-50 disabled:opacity-50"><Trash2 className="h-4 w-4" />Remove</button>}
      </div>}
    </div>

    <div>
      <label htmlFor="gemstone-gallery-images" className="mb-2 block text-sm font-medium">Gallery images <span className="font-normal text-slate-400">(up to 10 per upload)</span></label>
      <label htmlFor="gemstone-gallery-images" className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-600 hover:border-[#ad8841] dark:border-slate-700 dark:text-slate-300">
        <ImagePlus className="h-5 w-5 text-[#ad8841]" />
        <span className="min-w-0 flex-1 truncate">{galleryFiles.length ? `${galleryFiles.length} new image${galleryFiles.length === 1 ? "" : "s"} selected` : "Select up to 10 gallery image files"}</span>
        <span className="shrink-0 rounded-lg bg-[#ad8841] px-3 py-2 text-xs font-semibold text-white">Choose gallery</span>
      </label>
      <input id="gemstone-gallery-images" type="file" accept="image/*" multiple className="sr-only" onChange={(event) => onGalleryChange(Array.from(event.target.files ?? []))} />
      {(currentGallery.length > 0 || galleryPreviews.length > 0) && <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
        {currentGallery.map((image) => <div key={image.id} className="relative">
          <Image src={image.url} alt="Gemstone gallery image" width={100} height={100} unoptimized className="aspect-square w-full rounded-lg object-cover" />
          {gemstone && <button type="button" disabled={isDeleting} onClick={() => onDeleteGalleryImage(image.id)} aria-label="Remove gallery image" className="absolute right-1 top-1 rounded-md bg-white/90 p-1.5 text-red-600 shadow disabled:opacity-50"><Trash2 className="h-4 w-4" /></button>}
        </div>)}
        {galleryPreviews.map((url, index) => <Image key={url} src={url} alt={`New gallery image ${index + 1}`} width={100} height={100} unoptimized className="aspect-square w-full rounded-lg object-cover" />)}
      </div>}
    </div>
  </div>;
}
