export interface Cours {
  id?: number;
  name: string;
  pdfPath?: string;
  datePublication?: string;

  module?: {
    id: number;
    name: string;
    description?: string;
  };
}
