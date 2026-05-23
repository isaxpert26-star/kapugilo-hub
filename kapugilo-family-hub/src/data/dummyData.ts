import { FamilyMember, Post, Message, FamilyEvent, Album, GalleryMedia, FamilyNotification } from '../types';

export const initialMembers: FamilyMember[] = [
  {
    id: 'm1',
    fullName: 'Stephen Kapugilo',
    phoneNumber: '+255 711 000 001',
    birthday: '1954-04-12',
    gender: 'Male',
    position: 'Family Patriarch (Grandpa)',
    avatarUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&auto=format&fit=crop&q=80',
    bio: 'Family patriarch. Retired teacher, lover of storytelling, historical books, coffee, and watching his grandchildren grow.',
    role: 'Admin',
    parentId: null,
    spouseId: 'm2',
    generation: 1
  },
  {
    id: 'm2',
    fullName: 'Sarah Kapugilo',
    phoneNumber: '+255 711 000 002',
    birthday: '1958-09-24',
    gender: 'Female',
    position: 'Family Matriarch (Grandma)',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    bio: 'The sweet heart and superb cook of the Kapugilo family. Keeps the family unified with her warm wisdom.',
    role: 'Member',
    parentId: null,
    spouseId: 'm1',
    generation: 1
  },
  {
    id: 'm3',
    fullName: 'David Kapugilo',
    phoneNumber: '+255 712 111 222',
    birthday: '1980-11-15',
    gender: 'Male',
    position: 'First Son (Father)',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    bio: 'Software engineer and chief hub architect. Organizes regular family checkins and coordinate projects.',
    role: 'Admin',
    parentId: 'm1',
    spouseId: 'm4',
    generation: 2
  },
  {
    id: 'm4',
    fullName: 'Maria Kapugilo',
    phoneNumber: '+255 712 333 444',
    birthday: '1984-06-08',
    gender: 'Female',
    position: 'Daughter-in-law (Mother)',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    bio: 'Creative high school mathematics teacher. Passionate about flower gardening, hiking, and organic cooking.',
    role: 'Member',
    parentId: null,
    spouseId: 'm3',
    generation: 2
  },
  {
    id: 'm5',
    fullName: 'Elizah Kapugilo',
    phoneNumber: '+255 713 555 666',
    birthday: '2008-05-30',
    gender: 'Female',
    position: 'First Daughter (Grandchild)',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    bio: 'A high-school junior. Creative coder, volleyball enthusiast, and amateur family portrait photographer.',
    role: 'Member',
    parentId: 'm3',
    spouseId: null,
    generation: 3
  },
  {
    id: 'm6',
    fullName: 'Junior Kapugilo',
    phoneNumber: '+255 713 777 888',
    birthday: '2012-07-22',
    gender: 'Male',
    position: 'Second Son (Grandchild)',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    bio: 'Budding football prodigy and video game champion. Loves playing with family pets and telling dad jokes.',
    role: 'Member',
    parentId: 'm3',
    spouseId: null,
    generation: 3
  }
];

export const initialPosts: Post[] = [
  {
    id: 'p1',
    authorId: 'm3',
    authorName: 'David Kapugilo',
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    content: 'Welcome to our brand new KAPUGILO FAMILY HUB! Prepared this platform so we can preserve our memories, stay updated on birthdays, coordinate our family meetings, and always keep in touch without losing historical depth. Feel free to upload photos to our gallery!',
    createdAt: '2026-05-22T14:30:00Z',
    likes: ['m1', 'm2', 'm4', 'm5'],
    comments: [
      {
        id: 'c1',
        postId: 'p1',
        authorId: 'm1',
        authorName: 'Stephen Kapugilo',
        authorAvatar: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&auto=format&fit=crop&q=80',
        content: 'This is absolutely splendid, David! Technology bringing the family unit together. High five!',
        createdAt: '2026-05-22T15:00:22Z'
      },
      {
        id: 'c2',
        postId: 'p1',
        authorId: 'm5',
        authorName: 'Elizah Kapugilo',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        content: 'Love this so much, Dad! I will be uploading our last weekend hiking photos to the album.',
        createdAt: '2026-05-22T15:45:00Z'
      }
    ],
    category: 'announcement'
  },
  {
    id: 'p2',
    authorId: 'm4',
    authorName: 'Maria Kapugilo',
    authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    content: 'Just harvested some fresh carrots and cherry tomatoes from our backyard garden! Junior helped clean them up. Anyone ready for some organic salad this weekend? 🥗🌱',
    imageUrl: 'https://images.unsplash.com/photo-1566385273619-5f15c2ec3927?w=1200&auto=format&fit=crop&q=80',
    createdAt: '2026-05-21T09:12:00Z',
    likes: ['m2', 'm5', 'm6'],
    comments: [
      {
        id: 'c3',
        postId: 'p2',
        authorId: 'm2',
        authorName: 'Sarah Kapugilo',
        authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        content: 'Those look delicious, Maria! Save some for me, I will bake the cornmeal pudding standard to go along with it.',
        createdAt: '2026-05-21T10:05:00Z'
      }
    ],
    category: 'update'
  }
];

export const initialMessages: Message[] = [
  {
    id: 'msg1',
    senderId: 'm1',
    receiverId: 'group',
    content: 'Good morning family! Hope everyone is keeping warm. Looking forward to our graduation meeting next week.',
    createdAt: '2026-05-23T07:15:00Z'
  },
  {
    id: 'msg2',
    senderId: 'm4',
    receiverId: 'group',
    content: 'Morning Grandpa! Yes, we have started preparation. Elizah is practicing her presentation.',
    createdAt: '2026-05-23T07:45:00Z'
  },
  {
    id: 'msg3',
    senderId: 'm6',
    receiverId: 'group',
    content: 'Can we have ice cream at the party? Please tell me yes! 🍦😋',
    createdAt: '2026-05-23T08:02:00Z'
  },
  {
    id: 'msg4',
    senderId: 'm3',
    receiverId: 'm1', // Direct from David to Stephen
    content: 'Hey Father, I ordered the books you requested. They should arrive on Monday.',
    createdAt: '2026-05-23T08:15:00Z'
  },
  {
    id: 'msg5',
    senderId: 'm1',
    receiverId: 'm3',
    content: 'Wonderful! Thank you David, you are a reliable son.',
    createdAt: '2026-05-23T08:30:00Z'
  }
];

export const initialEvents: FamilyEvent[] = [
  {
    id: 'e1',
    title: 'Elizah High School Graduation Ceremony',
    type: 'Graduation',
    description: 'Celebrating our dear Elizah completing High School with flying colors. A small family dinner party will follow at the Starlight Gardens.',
    date: '2026-05-30',
    time: '14:00',
    location: 'Starlight Gardens Hall B',
    creatorId: 'm3',
    createdAt: '2026-05-15T12:00:00Z'
  },
  {
    id: 'e2',
    title: 'Grandpa Stephen Birthday Dinner',
    type: 'Birthday',
    description: 'Stephen turns 72! Let us gather for his favorite home-cooked pilau, storytelling, and old photo browsing.',
    date: '2026-06-12',
    time: '18:00',
    location: 'Grandpa Home, Dar es Salaam',
    creatorId: 'm2',
    createdAt: '2026-05-10T10:00:00Z'
  },
  {
    id: 'e3',
    title: 'Annual Family Development Meeting',
    type: 'Meeting',
    description: 'Planning community investments, family land management, health progress reviews, and children high studies funds setup.',
    date: '2026-06-20',
    time: '10:00',
    location: 'Virtual Zoom / Main Living Room',
    creatorId: 'm3',
    createdAt: '2026-05-18T08:00:00Z'
  }
];

export const initialAlbums: Album[] = [
  {
    id: 'a1',
    title: 'Grandparents 50th Golden Wedding',
    description: 'Beautiful celebration of Grandpas & Grandmas five decades of marriage, love and guidance.',
    category: 'Weddings',
    coverUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'a2',
    title: 'Hiking Adventures & Nature Trips',
    description: 'Recollections of our family travels, mountain base scaling, and fun outdoor weekends.',
    category: 'General',
    coverUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'a3',
    title: 'Birthdays & Shared Holidays',
    description: 'Blowing candles, gift surprise expressions, and laughter across generations.',
    category: 'Birthdays',
    coverUrl: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&auto=format&fit=crop&q=80'
  }
];

export const initialMedia: GalleryMedia[] = [
  {
    id: 'g1',
    albumId: 'a1',
    title: 'Golden Toast',
    url: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&auto=format&fit=crop&q=80',
    type: 'photo',
    uploadedBy: 'David Kapugilo',
    createdAt: '2026-05-10T13:00:00Z'
  },
  {
    id: 'g2',
    albumId: 'a1',
    title: 'Stephen and Sarah Portrait',
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=80',
    type: 'photo',
    uploadedBy: 'Elizah Kapugilo',
    createdAt: '2026-05-10T13:15:00Z'
  },
  {
    id: 'g3',
    albumId: 'a2',
    title: 'Peak Sunset Elevation',
    url: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=800&auto=format&fit=crop&q=80',
    type: 'photo',
    uploadedBy: 'Elizah Kapugilo',
    createdAt: '2026-05-14T17:30:00Z'
  },
  {
    id: 'g4',
    albumId: 'a3',
    title: 'Surprise Gift Arrival',
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80',
    type: 'photo',
    uploadedBy: 'Maria Kapugilo',
    createdAt: '2026-04-12T19:00:00Z'
  }
];

export const initialNotifications: FamilyNotification[] = [
  {
    id: 'n1',
    type: 'Event',
    title: 'Upcoming Graduation Ceremony',
    message: 'Elizah Graduation is scheduled for May 30, 2026. Keep gifts and well wishes ready!',
    isRead: false,
    createdAt: '2026-05-23T09:00:00Z'
  },
  {
    id: 'n2',
    type: 'Announcement',
    title: 'New Hub Launched',
    message: 'KAPUGILO FAMILY HUB is now live! Update your bio, check the family list and start chatting.',
    isRead: true,
    createdAt: '2026-05-22T14:35:00Z'
  }
];
