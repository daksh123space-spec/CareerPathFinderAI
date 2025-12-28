
export interface UserGrade {
  id: string;
  subject: string;
  grade: string;
}

export interface CareerRecommendation {
  careerTitle: string;
  description: string;
  whyFit: string;
  nextSteps: string[];
  salaryExpectation: string;
  requiredEducation: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum GradeValue {
  A_PLUS = 'A+',
  A = 'A',
  A_MINUS = 'A-',
  B_PLUS = 'B+',
  B = 'B',
  B_MINUS = 'B-',
  C_PLUS = 'C+',
  C = 'C',
  D = 'D',
  F = 'F'
}
