import type { FileWithPreview } from "@/hooks/use-file-upload";

function isNativeFile(file: File | unknown): file is File {
  return typeof File !== "undefined" && file instanceof File;
}

export function buildThumbnailFormData(files: FileWithPreview[]): FormData {
  const formData = new FormData();

  files.forEach(({ file }) => {
    if (isNativeFile(file)) {
      formData.append("thumbnails", file);
    }
  });

  return formData;
}

export function resolveImageUrl(url: string) {
  const base = import.meta.env.VITE_API_URL;

  if (!url) return "";

  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  return `${base}${url}`;
}
