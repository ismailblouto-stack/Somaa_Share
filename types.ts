
export type Language = 'en' | 'ar' | 'fr' | 'ru';

export interface Translation {
  siteName: string;
  siteDescription: string;
  loginWithGmail: string;
  logout: string;
  uploadVideo: string;
  selectVideoFile: string;
  uploading: string;
  uploadSuccess: string;
  yourVideos: string;
  noVideos: string;
  backToDashboard: string;
  share: string;
  copyLink: string;
  shareOnFacebook: string;
  linkCopied: string;
  designedBy: string;
  fileSize: string;
}

export type Translations = {
  [key in Language]: Translation;
};

export interface User {
  name: string;
  email: string;
  avatar: string;
}

export interface Video {
  id: string;
  name: string;
  url: string;
  size: number; // in bytes
}
