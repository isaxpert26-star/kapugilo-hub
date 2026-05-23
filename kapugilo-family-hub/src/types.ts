/**
 * KAPUGILO FAMILY HUB
 * Global Domain State and Type Declarations
 */

export type UserRole = 'Admin' | 'Member';

export interface FamilyMember {
  id: string;
  fullName: string;
  phoneNumber: string;
  birthday: string; // YYYY-MM-DD
  gender: 'Male' | 'Female' | 'Other';
  position: string; // e.g., "Grandfather", "Mother", "First Son", etc.
  avatarUrl: string; // Base64 or standard visual placeholder
  bio: string;
  role: UserRole;
  parentId: string | null; // For the Tree structure
  spouseId: string | null; // For spouse matching
  generation: 1 | 2 | 3; // 1: Grandparents, 2: Parents, 3: Children/Grandchildren
  residence?: string; // Mji/Mahali anapoishi sasa (Mfano: Dar es Salaam, Dodoma)
  occupation?: string; // Kazi au Taaluma yake (Mfano: Mhandisi, Mfanyabiashara)
  email?: string; // Barua pepe ya mawasiliano
  mchangoStatus?: string; // Kumbukumbu ya Michango ya Familia (Mfano: Amekamilisha, Bado)
  education?: string; // Shule au Chuo alichosoma / Ngazi ya Elimu
  bloodGroup?: string; // Kundi la Damu (Siri/Salama likitokea dharura)
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  imageUrl?: string;
  createdAt: string; // Standard ISO or relative timing
  likes: string[]; // List of member IDs who liked this post
  comments: Comment[];
  category?: 'announcement' | 'update' | 'memory' | 'milestone';
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: 'group' | string; // 'group' or direct memberId
  content: string;
  mediaUrl?: string;
  mediaType?: 'photo' | 'video';
  createdAt: string;
}

export interface FamilyEvent {
  id: string;
  title: string;
  type: 'Birthday' | 'Wedding' | 'Meeting' | 'Graduation' | 'Condolence' | 'Announcements';
  description: string;
  date: string; // YYYY-MM-DD
  time?: string;
  location: string;
  creatorId: string;
  createdAt: string;
}

export interface Album {
  id: string;
  title: string;
  description: string;
  category: 'Weddings' | 'Birthdays' | 'Meetings' | 'Graduations' | 'Condolences' | 'General';
  coverUrl: string;
}

export interface GalleryMedia {
  id: string;
  albumId: string;
  title: string;
  url: string; // url or base64
  type: 'photo' | 'video';
  uploadedBy: string;
  createdAt: string;
}

export interface FamilyNotification {
  id: string;
  type: 'Message' | 'Post' | 'Comment' | 'Birthday' | 'Event' | 'Announcement';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}
