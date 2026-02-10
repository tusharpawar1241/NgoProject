
export enum UserRole {
  VOLUNTEER = 'VOLUNTEER',
  NGO = 'NGO',
  ADMIN = 'ADMIN'
}

export enum OpportunityType {
  VOLUNTEER = 'Volunteer',
  INTERNSHIP = 'Internship',
  PART_TIME = 'Part-time',
  FULL_TIME = 'Full-time'
}

export enum CauseArea {
  EDUCATION = 'Education',
  HEALTH = 'Health',
  ENVIRONMENT = 'Environment',
  ANIMAL_WELFARE = 'Animal Welfare',
  POVERTY = 'Poverty Alleviation',
  DISASTER_RELIEF = 'Disaster Relief',
  WOMEN_EMPOWERMENT = 'Women Empowerment'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  isVerified?: boolean; // For NGOs
  skills?: string[];
  interests?: CauseArea[];
  location?: string;
  regNumber?: string; // For NGOs
}

export interface Opportunity {
  id: string;
  ngoId: string;
  ngoName: string;
  ngoLogo?: string;
  title: string;
  description: string;
  type: OpportunityType;
  cause: CauseArea;
  skills: string[];
  location: string;
  isRemote: boolean;
  duration: string;
  deadline: string;
  createdAt: string;
  applicantsCount: number;
}

export interface Application {
  id: string;
  opportunityId: string;
  volunteerId: string;
  volunteerName: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  appliedAt: string;
  message?: string;
}

export interface VolunteerImpact {
  id: string;
  volunteerId: string;
  volunteerName: string;
  ngoName: string;
  workTitle: string;
  cause: CauseArea;
  fundsRaised: number;
  dateCompleted: string;
}

export interface Certificate {
  id: string;
  volunteerId: string;
  ngoName: string;
  opportunityTitle: string;
  issueDate: string;
  certificateUrl: string;
}

export interface Contribution {
  id: string;
  volunteerId: string;
  title: string;
  ngoName: string;
  date: string;
  hours: number;
  points: number;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING';
  read: boolean;
  createdAt: string;
}
