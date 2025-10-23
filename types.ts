
export interface Tab {
  id: string;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
}

export interface UploadedFile {
    file: File;
    base64: string;
    mimeType: string;
}
