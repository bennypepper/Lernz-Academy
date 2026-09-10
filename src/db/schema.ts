import { pgTable, text, timestamp, uuid, integer, numeric } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("student"), // 'student' | 'tutor' | 'admin'
  phone: text("phone"),
  image: text("image"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const tutors = pgTable("tutors", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id),
  name: text("name").notNull(),
  university: text("university").notNull(),
  major: text("major").notNull(),
  educationLevel: text("education_level").notNull(), // 'SD' | 'SMP' | 'SMA' | 'Kuliah'
  subjects: text("subjects").array(),
  hourlyRate: integer("hourly_rate").notNull(),
  bio: text("bio").notNull(),
  photoUrl: text("photo_url").notNull(),
  rating: numeric("rating").default("5.0"),
  reviewCount: integer("review_count").default(0),
  phone: text("phone").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const bookings = pgTable("bookings", {
  id: uuid("id").primaryKey().defaultRandom(),
  studentId: uuid("student_id").references(() => users.id).notNull(),
  studentName: text("student_name").notNull(),
  tutorId: text("tutor_id").notNull(),
  tutorName: text("tutor_name").notNull(),
  subject: text("subject").notNull(),
  educationLevel: text("education_level").notNull(),
  sessionDate: text("session_date").notNull(),
  sessionTime: text("session_time").notNull(),
  notes: text("notes"),
  status: text("status").notNull().default("Menunggu Konfirmasi"),
  tutorPhone: text("tutor_phone"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
