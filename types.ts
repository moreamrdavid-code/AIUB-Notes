
export interface Note {
  id: string;
  courseCode: string;
  courseName: string;
  teacherName: string;
  submittedBy: string;
  department: string;
  fileName: string;
  fileType: string;
  fileUrl: string;
  timestamp: number;
}

export interface Contributor {
  name: string;
  department: string;
  count: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface AppSettings {
  headline: string;
  logoUrl: string;
  footerText: string;
  developerName: string;
  developerProfilePicUrl: string;
  developerDept: string;
  developerBio: string;
}

export enum ViewMode {
  HOME = 'HOME',
  FIND = 'FIND',
  SUBMIT = 'SUBMIT',
  ADMIN_LOGIN = 'ADMIN_LOGIN',
  ADMIN_PANEL = 'ADMIN_PANEL',
  DEVELOPER = 'DEVELOPER',
  CONTRIBUTORS = 'CONTRIBUTORS'
}
