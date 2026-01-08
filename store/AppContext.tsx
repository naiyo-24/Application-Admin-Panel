
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { User, UserRole, Counsellor, Teacher, Student, Enquiry, Classroom, Course, Department, CourseSegment, Notification, PaymentStatus, EnquiryStatus, PayoutRecord } from '../types';

interface State {
  isAuthenticated: boolean;
  currentUser: User | null;
  counsellors: Counsellor[];
  teachers: Teacher[];
  students: Student[];
  enquiries: Enquiry[];
  classrooms: Classroom[];
  departments: Department[];
  courses: Course[];
  segments: CourseSegment[];
  notifications: Notification[];
  payouts: PayoutRecord[];
}

type Action =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'SET_COUNSELLORS'; payload: Counsellor[] }
  | { type: 'ADD_COUNSELLOR'; payload: Counsellor }
  | { type: 'UPDATE_COUNSELLOR'; payload: Counsellor }
  | { type: 'TERMINATE_COUNSELLOR'; payload: string }
  | { type: 'SET_TEACHERS'; payload: Teacher[] }
  | { type: 'ADD_TEACHER'; payload: Teacher }
  | { type: 'UPDATE_TEACHER'; payload: Teacher }
  | { type: 'SET_STUDENTS'; payload: Student[] }
  | { type: 'ADD_STUDENT'; payload: Student }
  | { type: 'UPDATE_STUDENT'; payload: Student }
  | { type: 'TERMINATE_STUDENT'; payload: string }
  | { type: 'SET_ENQUIRIES'; payload: Enquiry[] }
  | { type: 'UPDATE_ENQUIRY'; payload: { id: string, status: EnquiryStatus } }
  | { type: 'SET_CLASSROOMS'; payload: Classroom[] }
  | { type: 'ADD_CLASSROOM'; payload: Classroom }
  | { type: 'UPDATE_CLASSROOM'; payload: Classroom }
  | { type: 'ADD_DEPARTMENT'; payload: Department }
  | { type: 'UPDATE_DEPARTMENT'; payload: Department }
  | { type: 'DELETE_DEPARTMENT'; payload: string }
  | { type: 'ADD_COURSE'; payload: Course }
  | { type: 'UPDATE_COURSE'; payload: Course }
  | { type: 'DELETE_COURSE'; payload: string }
  | { type: 'ADD_SEGMENT'; payload: CourseSegment }
  | { type: 'UPDATE_SEGMENT'; payload: CourseSegment }
  | { type: 'DELETE_SEGMENT'; payload: string }
  | { type: 'ADD_PAYOUT'; payload: PayoutRecord }
  | { type: 'UPDATE_PAYOUT'; payload: PayoutRecord }
  | { type: 'SEND_NOTIFICATION'; payload: Notification };

const initialState: State = {
  isAuthenticated: false,
  currentUser: null,
  counsellors: [],
  teachers: [],
  students: [],
  enquiries: [],
  classrooms: [],
  departments: [],
  courses: [],
  segments: [],
  notifications: [],
  payouts: [],
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, isAuthenticated: true, currentUser: action.payload };
    case 'LOGOUT':
      return { ...state, isAuthenticated: false, currentUser: null };
    case 'SET_COUNSELLORS':
      return { ...state, counsellors: action.payload };
    case 'ADD_COUNSELLOR':
      return { ...state, counsellors: [...state.counsellors, action.payload] };
    case 'UPDATE_COUNSELLOR':
      return { ...state, counsellors: state.counsellors.map(c => c.id === action.payload.id ? action.payload : c) };
    case 'TERMINATE_COUNSELLOR':
      return { ...state, counsellors: state.counsellors.map(c => c.id === action.payload ? { ...c, status: 'TERMINATED' as any } : c) };
    case 'SET_TEACHERS':
      return { ...state, teachers: action.payload };
    case 'ADD_TEACHER':
      return { ...state, teachers: [...state.teachers, action.payload] };
    case 'UPDATE_TEACHER':
      return { ...state, teachers: state.teachers.map(t => t.id === action.payload.id ? action.payload : t) };
    case 'SET_STUDENTS':
      return { ...state, students: action.payload };
    case 'ADD_STUDENT':
      return { ...state, students: [...state.students, action.payload] };
    case 'UPDATE_STUDENT':
      return { ...state, students: state.students.map(s => s.id === action.payload.id ? action.payload : s) };
    case 'TERMINATE_STUDENT':
      return { ...state, students: state.students.map(s => s.id === action.payload ? { ...s, status: 'TERMINATED' as any } : s) };
    case 'SET_ENQUIRIES':
      return { ...state, enquiries: action.payload };
    case 'UPDATE_ENQUIRY':
      return { ...state, enquiries: state.enquiries.map(e => e.id === action.payload.id ? { ...e, status: action.payload.status } : e) };
    case 'SET_CLASSROOMS':
      return { ...state, classrooms: action.payload };
    case 'ADD_CLASSROOM':
      return { ...state, classrooms: [...state.classrooms, action.payload] };
    case 'UPDATE_CLASSROOM':
      return { ...state, classrooms: state.classrooms.map(c => c.id === action.payload.id ? action.payload : c) };
    case 'ADD_DEPARTMENT':
      return { ...state, departments: [...state.departments, action.payload] };
    case 'UPDATE_DEPARTMENT':
      return { ...state, departments: state.departments.map(d => d.department_id === action.payload.department_id ? action.payload : d) };
    case 'DELETE_DEPARTMENT':
      return { ...state, departments: state.departments.filter(d => d.department_id !== action.payload) };
    case 'ADD_COURSE':
      return { ...state, courses: [...state.courses, action.payload] };
    case 'UPDATE_COURSE':
      return { ...state, courses: state.courses.map(c => c.course_id === action.payload.course_id ? action.payload : c) };
    case 'DELETE_COURSE':
      return { ...state, courses: state.courses.filter(c => c.course_id !== action.payload) };
    case 'ADD_SEGMENT':
      return { ...state, segments: [...state.segments, action.payload] };
    case 'UPDATE_SEGMENT':
      return { ...state, segments: state.segments.map(s => s.segment_id === action.payload.segment_id ? action.payload : s) };
    case 'DELETE_SEGMENT':
      return { ...state, segments: state.segments.filter(s => s.segment_id !== action.payload) };
    case 'ADD_PAYOUT':
      return { ...state, payouts: [action.payload, ...state.payouts] };
    case 'UPDATE_PAYOUT':
      return { ...state, payouts: state.payouts.map(p => p.id === action.payload.id ? action.payload : p) };
    case 'SEND_NOTIFICATION':
      return { ...state, notifications: [action.payload, ...state.notifications] };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  React.useEffect(() => {
    // Mock Data Initialization
    const mockDepartments: Department[] = [
      { department_id: 'd1', department_code: 'AV-01', department_name: 'Aviation Engineering', department_description: 'Core aeronautical and mechanical hub.', is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { department_id: 'd2', department_code: 'OP-02', department_name: 'Flight Operations', department_description: 'Cabin crew and pilot management.', is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    ];
    mockDepartments.forEach(d => dispatch({ type: 'ADD_DEPARTMENT', payload: d }));

    const mockCourses: Course[] = [
      { course_id: 'crs1', course_code: 'CPL-001', course_name: 'Commercial Pilot License', course_description: 'Professional pilot training program.', department_id: 'd2', is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { course_id: 'crs2', course_code: 'CC-101', course_name: 'International Cabin Crew', course_description: 'Safety and service excellence training.', department_id: 'd2', is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    ];
    mockCourses.forEach(c => dispatch({ type: 'ADD_COURSE', payload: c }));

    const mockSegments: CourseSegment[] = [
      { 
        segment_id: 'seg1', course_id: 'crs1', segment_type: 'EXECUTIVE', total_fees_amount: 500000, fees_currency: 'INR', 
        training_mode: 'Hybrid', placement_type: 'Guaranteed', placement_rate_percentage: 98, is_active: true, created_at: new Date().toISOString(),
        male_min_height_cm: 170, male_max_height_cm: 195, male_min_weight_kg: 60, male_max_weight_kg: 90, male_vision_standard: '6/6 Perfect',
        female_min_height_cm: 165, female_max_height_cm: 185, female_min_weight_kg: 50, female_max_weight_kg: 75, female_vision_standard: '6/6 Perfect',
        educational_qualification: '12th Science with Physics/Maths', medical_qualification: 'Class 1 DGCA Medical Certificate',
        classes_starting_from: '2024-03-01', installment_policy: 'Quarterly Payments Available',
        advantages: 'Flight Sim Access • International Job Board • Global Network'
      },
      { 
        segment_id: 'seg2', course_id: 'crs2', segment_type: 'GENERAL', total_fees_amount: 80000, fees_currency: 'INR', 
        training_mode: 'Offline', placement_type: 'Assisted', placement_rate_percentage: 85, is_active: true, created_at: new Date().toISOString(),
        male_min_height_cm: 170, male_max_height_cm: 190, male_min_weight_kg: 65, male_max_weight_kg: 85,
        female_min_height_cm: 160, female_max_height_cm: 180, female_min_weight_kg: 50, female_max_weight_kg: 70,
        educational_qualification: 'Graduate in any stream', medical_qualification: 'Physical fitness certificate',
        classes_starting_from: '2024-04-15', installment_policy: 'One-time payment 10% discount',
        advantages: 'Grooming Sessions • Mock Cabin • Language Lab'
      }
    ];
    mockSegments.forEach(s => dispatch({ type: 'ADD_SEGMENT', payload: s }));
    
    // Existing Mocks
    const mockCounsellors: Counsellor[] = [
      { id: 'c1', name: 'John Doe', email: 'john@vwings.com', phone: '+91 98765 43210', role: UserRole.COUNSELLOR, status: 'ACTIVE', admissionCode: 'VW-C-1001', totalEnquiries: 45, conversions: 12, fixedSalary: 25000, commissionRate: 5, qualification: 'MBA', experience: '4 Years', joinDate: '2022-01-15', bankDetails: { accountNumber: '123456789012', ifsc: 'HDFC0001234', accountName: 'John Doe', bankName: 'HDFC Bank', branchName: 'Mumbai Main' } },
      { id: 'c2', name: 'Jane Smith', email: 'jane@vwings.com', phone: '+91 87654 32109', role: UserRole.COUNSELLOR, status: 'ACTIVE', admissionCode: 'VW-C-1002', totalEnquiries: 38, conversions: 8, fixedSalary: 25000, commissionRate: 5, qualification: 'Graduate', experience: '2 Years', joinDate: '2023-03-10', bankDetails: { accountNumber: '987654321098', ifsc: 'ICIC0005678', accountName: 'Jane Smith', bankName: 'ICICI Bank', branchName: 'Delhi North' } },
    ];
    dispatch({ type: 'SET_COUNSELLORS', payload: mockCounsellors });

    const mockTeachers: Teacher[] = [
      { id: 't1', name: 'Prof. Xavier', email: 'charles@vwings.com', role: UserRole.TEACHER, status: 'ACTIVE', phone: '9988776655', qualification: 'Ph.D.', experience: '15 Years', bio: 'Exp', joinDate: '2021-05-10', classrooms: ['cr1'], isClassroomAdmin: true, salary: 45000, bankDetails: { accountNumber: '556677889900', ifsc: 'SBIN0001234', accountName: 'Charles Xavier', bankName: 'SBI', branchName: 'NY' } },
      { id: 't2', name: 'Jean Grey', email: 'jean@vwings.com', role: UserRole.TEACHER, status: 'ACTIVE', phone: '8877665544', qualification: 'M.Sc.', experience: '8 Years', bio: 'Jean specializes in cabin crew safety.', joinDate: '2022-08-20', classrooms: [], isClassroomAdmin: false, salary: 38000, bankDetails: { accountNumber: '112233445566', ifsc: 'KKBK0000999', accountName: 'Jean Grey', bankName: 'Kotak Bank', branchName: 'Westchester' } },
    ];
    dispatch({ type: 'SET_TEACHERS', payload: mockTeachers });

    const mockStudents: Student[] = [
      { 
        id: 's1', studentCode: 'VW-S-1001', phone: '9988776655', name: 'Bobby Drake', email: 'bobby@mail.com', role: UserRole.STUDENT, status: 'ACTIVE', classroomId: 'cr1', courseId: 'crs1', enrolledDate: '2023-10-15', feeStatus: PaymentStatus.PAID, totalPaid: 500000, totalPending: 0,
        totalCourseFees: 500000, totalSemesters: 4, currentSemester: 2,
        paymentHistory: [
          { id: 'p1', month: 'October', year: '2023', amount: 250000, date: '2023-10-15', method: 'UPI', transactionId: 'TXN101' },
          { id: 'p2', month: 'November', year: '2023', amount: 250000, date: '2023-11-15', method: 'Net Banking', transactionId: 'TXN102' }
        ]
      },
      { 
        id: 's2', studentCode: 'VW-S-1002', phone: '8877665544', name: 'Scott Summers', email: 'scott@mail.com', role: UserRole.STUDENT, status: 'ACTIVE', classroomId: 'cr1', courseId: 'crs2', enrolledDate: '2024-01-05', feeStatus: PaymentStatus.PENDING, totalPaid: 20000, totalPending: 60000,
        totalCourseFees: 80000, totalSemesters: 2, currentSemester: 1,
        paymentHistory: [
          { id: 'p3', month: 'January', year: '2024', amount: 20000, date: '2024-01-05', method: 'Cash', transactionId: 'TXN201' }
        ]
      },
    ];
    dispatch({ type: 'SET_STUDENTS', payload: mockStudents });

    const mockClassrooms: Classroom[] = [
      { id: 'cr1', name: 'Elite Aviation A1', classCode: 'VW-CL-001', adminTeacherId: 't1', teacherIds: ['t1'], studentIds: ['s1', 's2'], youtubeLinks: [], meetLink: 'link', courseId: 'crs1' },
    ];
    dispatch({ type: 'SET_CLASSROOMS', payload: mockClassrooms });

  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
