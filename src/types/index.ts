export interface UserInfo {
  id: number;
  nickname: string;
  avatar: string;
  introduce?: string;
  city?: string;
}

export interface Poi {
  id: number;
  name: string;
  typeId: number; // 1-美食 2-景点 3-酒店 4-休闲
  address: string;
  longitude: number;
  latitude: number;
  score: number;  // 0-50 → display as 0-5.0
  price: number;
  images: string; // comma-separated URLs
}

export interface Blog {
  id: number;
  poiId: number;
  userId: number;
  title: string;
  content: string;
  images: string; // up to 9, comma-separated
  liked: number;
  comments: number;
  createTime: string;
}

export interface TravelGroup {
  id: number;
  creatorId: number;
  title: string;
  destination: string;
  maxMembers: number;
  currentMembers: number;
  departTime: string;
  status: number; // 1-组队中 2-已满员 3-已结束
}
