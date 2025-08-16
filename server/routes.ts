import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuerySchema, insertBookingSchema, insertRegistrationSchema, insertGalleryImageSchema, insertTestimonialSchema, insertVideoSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { ZodError } from "zod";
import multer from "multer";
import path from "path";
import fs from "fs";

// Helper function to validate data with Zod schemas
function validateData<T>(schema: any, data: any): T {
  try {
    return schema.parse(data);
  } catch (error) {
    if (error instanceof ZodError) {
      throw new Error(fromZodError(error).message);
    }
    throw error;
  }
}

// Configure multer for file uploads
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage_multer = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage_multer,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === 'image') {
      // Allow only image files
      if (file.mimetype.startsWith('image/')) {
        cb(null, true);
      } else {
        cb(new Error('Only image files are allowed'));
      }
    } else if (file.fieldname === 'video') {
      // Allow only video files
      if (file.mimetype.startsWith('video/')) {
        cb(null, true);
      } else {
        cb(new Error('Only video files are allowed'));
      }
    } else {
      cb(new Error('Invalid field name'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve uploaded files
  app.use('/uploads', express.static(uploadDir));

  // Queries
  app.post('/api/queries', async (req, res) => {
    try {
      const validatedData = validateData(insertQuerySchema, req.body);
      const query = await storage.createQuery(validatedData);
      res.json(query);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get('/api/queries', async (req, res) => {
    try {
      const queries = await storage.getQueries();
      res.json(queries);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Bookings
  app.post('/api/bookings', async (req, res) => {
    try {
      const validatedData = validateData(insertBookingSchema, req.body);
      const booking = await storage.createBooking(validatedData);
      res.json(booking);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get('/api/bookings', async (req, res) => {
    try {
      const bookings = await storage.getBookings();
      res.json(bookings);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Registrations with file uploads
  const registrationUpload = multer({
    storage: multer.diskStorage({
      destination: 'uploads/registrations',
      filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `${Date.now()}-${Math.random().toString(36).substring(7)}${ext}`);
      }
    }),
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
    fileFilter: (req, file, cb) => {
      const allowedTypes = /jpeg|jpg|png|pdf/;
      const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
      const mimetype = allowedTypes.test(file.mimetype);
      
      if (mimetype && extname) {
        return cb(null, true);
      } else {
        cb(new Error('Only images and PDF files are allowed'));
      }
    }
  });

  app.post('/api/registrations', registrationUpload.fields([
    { name: 'studentPhoto', maxCount: 1 },
    { name: 'aadharFront', maxCount: 1 },
    { name: 'aadharBack', maxCount: 1 },
    { name: 'parentAadhar', maxCount: 1 },
    { name: 'universityId', maxCount: 1 }
  ]), async (req, res) => {
    try {
      // Ensure uploads directory exists
      const uploadsDir = path.join(process.cwd(), 'uploads/registrations');
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }

      const files = req.files as { [fieldname: string]: Express.Multer.File[] };
      
      const registrationData = {
        ...req.body,
        studentPhoto: files.studentPhoto?.[0]?.filename || '',
        aadharFront: files.aadharFront?.[0]?.filename || '',
        aadharBack: files.aadharBack?.[0]?.filename || '',
        parentAadhar: files.parentAadhar?.[0]?.filename || '',
        universityId: files.universityId?.[0]?.filename || '',
      };

      const validatedData = validateData(insertRegistrationSchema, registrationData);
      const registration = await storage.createRegistration(validatedData);
      res.json(registration);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get('/api/registrations', async (req, res) => {
    try {
      const registrations = await storage.getRegistrations();
      res.json(registrations);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Gallery Images
  app.post('/api/gallery/upload', upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No image file provided' });
      }

      const imageData = {
        filename: req.file.filename,
        originalName: req.file.originalname,
        url: `/uploads/${req.file.filename}`,
        alt: req.body.alt || req.file.originalname,
      };

      const validatedData = validateData(insertGalleryImageSchema, imageData);
      const image = await storage.createGalleryImage(validatedData);
      res.json(image);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get('/api/gallery', async (req, res) => {
    try {
      const images = await storage.getGalleryImages();
      res.json(images);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete('/api/gallery/:id', async (req, res) => {
    try {
      const success = await storage.deleteGalleryImage(req.params.id);
      if (success) {
        res.json({ message: 'Image deleted successfully' });
      } else {
        res.status(404).json({ message: 'Image not found' });
      }
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Testimonials
  app.post('/api/testimonials', async (req, res) => {
    try {
      const validatedData = validateData(insertTestimonialSchema, req.body);
      const testimonial = await storage.createTestimonial(validatedData);
      res.json(testimonial);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get('/api/testimonials', async (req, res) => {
    try {
      const testimonials = await storage.getTestimonials();
      res.json(testimonials);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Videos
  app.post('/api/videos/upload', upload.single('video'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No video file provided' });
      }

      const videoData = {
        filename: req.file.filename,
        originalName: req.file.originalname,
        url: `/uploads/${req.file.filename}`,
        title: req.body.title || req.file.originalname,
        description: req.body.description || '',
        active: false,
      };

      const validatedData = validateData(insertVideoSchema, videoData);
      const video = await storage.createVideo(validatedData);
      res.json(video);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get('/api/videos', async (req, res) => {
    try {
      const videos = await storage.getVideos();
      res.json(videos);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get('/api/videos/active', async (req, res) => {
    try {
      const video = await storage.getActiveVideo();
      res.json(video || null);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post('/api/videos/:id/activate', async (req, res) => {
    try {
      const video = await storage.setActiveVideo(req.params.id);
      if (video) {
        res.json(video);
      } else {
        res.status(404).json({ message: 'Video not found' });
      }
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
