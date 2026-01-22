import { template } from "../store/montageStore";

export type ImontageEdit = {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  color?: string;
  background?: string;
};

export type IOverlayItem = {
  imageUrl: string;
  name: string;
};

export type IBackgroundItem = {
  imageUrl: string;
  name: string;
};

export type IproductOverlay = {
  type: 'image' | 'text';
  edit: ImontageEdit;
  imageUrl?: string;
  text?: string;
};

export type Imontage = {
  id: string;
  name: string;
  imageUrl: string;
  idSwellProduct?: string;
  idVariant?: string;
  idTemplate?: string;
  edit?: ImontageEdit;
  overlays?: IproductOverlay[];
  quantity?: number;
  preview?: string;
  previewImageUrl?: string;
  currentImageUrl?: string;
  version?: string;
  template?: template;
};
