export enum AppView {
  TOOL = 'TOOL',
  REPORT = 'REPORT',
  VIVA = 'VIVA'
}

export interface Section {
  title: string;
  content: string | string[];
  code?: string;
  diagramType?: 'DFD0' | 'DFD1' | 'USECASE' | 'CLASS' | 'SEQUENCE';
}

export interface StegoResult {
  success: boolean;
  message?: string;
  imageDataUrl?: string;
  error?: string;
}

export const TERMINATOR = "$$H&S_END$$";