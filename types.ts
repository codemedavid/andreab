
export enum AppState {
  INITIAL,
  ENHANCING_IMAGE,
  REVIEWING_IMAGE,
  GENERATING_VIDEO,
  VIDEO_COMPLETE,
}

export interface UploadedImage {
  base64: string;
  mimeType: string;
  url: string;
}
