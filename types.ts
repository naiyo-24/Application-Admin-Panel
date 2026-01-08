
export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  COUNSELLOR = 'COUNSELLOR',
  STUDENT = 'STUDENT'
}

export enum EnquiryStatus {
  NEW = 'NEW',
  FOLLOW_UP = 'FOLLOW_UP',
  CONVERTED = 'CONVERTED',
  REJECTED = 'REJECTED'
}

export enum PaymentStatus {
  PAID = 'PAID',
  PENDING = 'PENDING',
  OVERDUE = 'OVERDUE'
}

export interface BankDetails {
  accountNumber: string;
  ifsc: string;
  accountName: string;
  bankName: string;
  branchName: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'TERMINATED';
}

export interface Counsellor extends User {
  admissionCode: string;
  phone: string;
  qualification: string;
  experience: string;
  joinDate: string;
  address?: string;
  totalEnquiries: number;
  conversions: number;
  fixedSalary: number;
  commissionRate: number; // percentage
  bankDetails: BankDetails;
}

export interface Teacher extends User {
  phone: string;
  qualification: string;
  experience: string;
  bio: string;
  joinDate: string;
  password?: string;
  classrooms: string[];
  isClassroomAdmin: boolean;
  salary: number;
  bankDetails: BankDetails;
}

export interface MonthlyPayment {
  id: string;
  month: string;
  year: string;
  amount: number;
  date: string;
  method: string;
  transactionId: string;
}

export interface Student extends User {
  studentCode: string;
  phone: string;
  classroomId: string;
  courseId: string;
  enrolledDate: string;
  feeStatus: PaymentStatus;
  totalPaid: number;
  totalPending: number;
  address?: string;
  // Enhanced Fee Fields
  totalCourseFees: number;
  totalSemesters: number;
  currentSemester: number;
  paymentHistory?: MonthlyPayment[];
}

export interface Classroom {
  id: string;
  name: string;
  classCode: string;
  adminTeacherId: string;
  teacherIds: string[];
  studentIds: string[];
  youtubeLinks: string[];
  meetLink: string;
  courseId: string;
}

// --- New Course Management Structure ---

export interface Department {
  department_id: string;
  department_code: string;
  department_name: string;
  department_description?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Course {
  course_id: string;
  course_code: string;
  course_name: string;
  course_description?: string;
  department_id: string;
  course_image_base64?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CourseSegment {
  segment_id: string;
  course_id: string;
  segment_type: 'GENERAL' | 'EXECUTIVE';
  
  // Physical Standards (Male)
  male_min_height_cm?: number;
  male_max_height_cm?: number;
  male_min_weight_kg?: number;
  male_max_weight_kg?: number;
  male_vision_standard?: string;
  
  // Physical Standards (Female)
  female_min_height_cm?: number;
  female_max_height_cm?: number;
  female_min_weight_kg?: number;
  female_max_weight_kg?: number;
  female_vision_standard?: string;
  
  // Education & Medical
  educational_qualification?: string;
  medical_qualification?: string;
  
  // Fees & Payments
  total_fees_amount?: number;
  fees_currency: string; // default "INR"
  installment_policy?: string;
  
  // Batch & Schedule
  classes_starting_from?: string; // Date string
  training_mode?: 'Offline' | 'Online' | 'Hybrid';
  
  // Placement
  placement_rate_percentage?: number;
  placement_type?: 'Assisted' | 'Guaranteed';
  
  // Highlights
  advantages?: string; // Bullet points
  additional_notes?: string;
  
  is_active: boolean;
  created_at: string;
}

export interface PayoutRecord {
  id: string;
  recipientId: string;
  recipientRole: UserRole.TEACHER | UserRole.COUNSELLOR;
  amount: number;
  transactionId: string;
  fromAccount: string;
  toAccount: string;
  date: string;
  month?: string;
  year?: string;
  courseName?: string;
  studentCount?: number;
  type: 'SALARY' | 'COMMISSION';
}

export interface Enquiry {
  id: string;
  studentName: string;
  email: string;
  phone: string;
  counsellorId: string;
  status: EnquiryStatus;
  date: string;
  notes: string;
  // Aviation Specific Criteria
  courseId: string;
  qualification: string;
  age: number;
  gender: string;
  height?: string; // e.g. "170 cm"
  weight?: string; // e.g. "65 kg"
  city: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  targetRole: UserRole | 'ALL';
  timestamp: string;
  sentBy: string;
}
