"use client";

import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

export function FileUpload({ onFileSelect, isLoading }: FileUploadProps) {
  const handleFile = useCallback(
    (file: File) => {
      if (!file.name.endsWith(".csv")) {
        alert("Будь ласка, завантажте CSV файл");
        return;
      }
      onFileSelect(file);
    },
    [onFileSelect],
  );


  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();

   
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className="border-2 border-dashed border-muted-foreground/30 rounded-xl p-12 text-center hover:border-primary/50 transition-colors"
    >
      <Upload className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
      <p className="mb-2 text-lg font-medium">Перетягніть CSV файл сюди</p>
      <p className="mb-6 text-sm text-muted-foreground">або</p>
      <Button
        disabled={isLoading}
        className="cursor-pointer"
        onClick={() => document.getElementById("csv-input")?.click()}
      >
        {isLoading ? "Завантаження..." : "Обрати файл"}
      </Button>
      <input
        id="csv-input"
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleInputChange}
      />
    </div>
  );
}
