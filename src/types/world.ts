export interface WorldItem {
  id: string;
  name: string;
  type: "file" | "folder";
  fileType: "txt" | "mp4" | "jpg" | "png" | "folder";
  thumbnail?: string;
  content?: string;
  position: { x: number; y: number };
  size: "sm" | "md" | "lg";
}
