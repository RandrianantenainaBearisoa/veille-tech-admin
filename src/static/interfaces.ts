interface Post {
  id: number;
  title: string;
  subtitle: string;
  content: string;
  visual_name: string;
  status: boolean | null;
}

interface Publication {
  id: number;
  date: Date; // Publication.created_at
  posts: Post[];
}

interface AdminDevice {
  identifier: string;
  name: string;
  model: string;
  os: string;
  os_version: string;
  android_sdk_version: string;
  platform: string;
  manufacturer: string;
  isVirtual: boolean;
  fcm_token: string;
}

export type { AdminDevice, Post, Publication };
