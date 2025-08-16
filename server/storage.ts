import { 
  type Query, 
  type InsertQuery,
  type Booking,
  type InsertBooking,
  type Registration,
  type InsertRegistration,
  type GalleryImage,
  type InsertGalleryImage,
  type Testimonial,
  type InsertTestimonial,
  type Video,
  type InsertVideo
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Queries
  createQuery(query: InsertQuery): Promise<Query>;
  getQueries(): Promise<Query[]>;
  
  // Bookings
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBookings(): Promise<Booking[]>;
  
  // Registrations
  createRegistration(registration: InsertRegistration): Promise<Registration>;
  getRegistrations(): Promise<Registration[]>;
  
  // Gallery Images
  createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage>;
  getGalleryImages(): Promise<GalleryImage[]>;
  deleteGalleryImage(id: string): Promise<boolean>;
  
  // Testimonials
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  getTestimonials(): Promise<Testimonial[]>;
  
  // Videos
  createVideo(video: InsertVideo): Promise<Video>;
  getVideos(): Promise<Video[]>;
  getActiveVideo(): Promise<Video | undefined>;
  setActiveVideo(id: string): Promise<Video | undefined>;
}

export class MemStorage implements IStorage {
  private queries: Map<string, Query>;
  private bookings: Map<string, Booking>;
  private registrations: Map<string, Registration>;
  private galleryImages: Map<string, GalleryImage>;
  private testimonials: Map<string, Testimonial>;
  private videos: Map<string, Video>;

  constructor() {
    this.queries = new Map();
    this.bookings = new Map();
    this.registrations = new Map();
    this.galleryImages = new Map();
    this.testimonials = new Map();
    this.videos = new Map();
    
    // Initialize with default testimonials
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Default testimonials from the website
    const defaultTestimonials = [
      {
        id: randomUUID(),
        name: "Gourav Jangid",
        course: "B.Tech (Computer Science)",
        content: "I've been living in Elegance Hostel for several months now and it's been a wonderful experience. The staff is incredibly friendly and accommodating, and they always go out of their way to make sure that I'm comfortable and have everything I need.",
        rating: "5",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Radhey Sharma",
        course: "B.Tech (Information Technology)",
        content: "I stayed at the Elegance hostel for three years, The rooms were clean and cozy, and the amenities were top-notch. I particularly enjoyed the common area, which was always bustling with activity and a great place to hang out with other students.",
        rating: "5",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Nirbhay Kumar",
        course: "B.Tech (Information Technology)",
        content: "This hostel was the perfect place to stay during my college years. The staff was always friendly and helpful, and the facilities were amazing. The hostel had a great community of students, and I was able to make many new friends during my stay.",
        rating: "5",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        createdAt: new Date(),
      },
    ];

    defaultTestimonials.forEach(testimonial => {
      this.testimonials.set(testimonial.id, testimonial);
    });

    // Default gallery images
    const defaultGalleryImages = [
      {
        id: randomUUID(),
        filename: "modern-room-1.jpg",
        originalName: "Modern Hostel Room",
        url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Modern hostel room with study desk and comfortable bed",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        filename: "students-studying.jpg",
        originalName: "Students Studying Together",
        url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Students studying together in common area",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        filename: "fitness-center.jpg",
        originalName: "Modern Fitness Center",
        url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Modern fitness center with gym equipment",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        filename: "dining-hall.jpg",
        originalName: "Modern Dining Hall",
        url: "https://images.unsplash.com/photo-1567521464027-f127ff144326?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Hostel dining hall with modern setup",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        filename: "garden-area.jpg",
        originalName: "Hostel Garden Area",
        url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Beautiful hostel garden area with seating",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        filename: "gaming-room.jpg",
        originalName: "Gaming Room",
        url: "https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Modern gaming room with entertainment",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        filename: "common-area.jpg",
        originalName: "Common Area",
        url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Spacious hostel common area for socializing",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        filename: "room-view-2.jpg",
        originalName: "Another Room View",
        url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Another modern hostel room view",
        createdAt: new Date(),
      },
    ];

    defaultGalleryImages.forEach(image => {
      this.galleryImages.set(image.id, image);
    });
  }

  // Queries
  async createQuery(insertQuery: InsertQuery): Promise<Query> {
    const id = randomUUID();
    const query: Query = { ...insertQuery, id, createdAt: new Date() };
    this.queries.set(id, query);
    return query;
  }

  async getQueries(): Promise<Query[]> {
    return Array.from(this.queries.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  // Bookings
  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = { ...insertBooking, id, createdAt: new Date() };
    this.bookings.set(id, booking);
    return booking;
  }

  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  // Registrations
  async createRegistration(insertRegistration: InsertRegistration): Promise<Registration> {
    const id = randomUUID();
    const registration: Registration = { ...insertRegistration, id, createdAt: new Date() };
    this.registrations.set(id, registration);
    return registration;
  }

  async getRegistrations(): Promise<Registration[]> {
    return Array.from(this.registrations.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  // Gallery Images
  async createGalleryImage(insertImage: InsertGalleryImage): Promise<GalleryImage> {
    const id = randomUUID();
    const image: GalleryImage = { ...insertImage, id, createdAt: new Date() };
    this.galleryImages.set(id, image);
    return image;
  }

  async getGalleryImages(): Promise<GalleryImage[]> {
    return Array.from(this.galleryImages.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async deleteGalleryImage(id: string): Promise<boolean> {
    return this.galleryImages.delete(id);
  }

  // Testimonials
  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = { ...insertTestimonial, id, createdAt: new Date() };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  // Videos
  async createVideo(insertVideo: InsertVideo): Promise<Video> {
    const id = randomUUID();
    const video: Video = { ...insertVideo, id, createdAt: new Date() };
    this.videos.set(id, video);
    return video;
  }

  async getVideos(): Promise<Video[]> {
    return Array.from(this.videos.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getActiveVideo(): Promise<Video | undefined> {
    return Array.from(this.videos.values()).find(video => video.active);
  }

  async setActiveVideo(id: string): Promise<Video | undefined> {
    // Deactivate all videos
    this.videos.forEach(video => {
      video.active = false;
    });
    
    // Activate the selected video
    const video = this.videos.get(id);
    if (video) {
      video.active = true;
      return video;
    }
    return undefined;
  }
}

export const storage = new MemStorage();
