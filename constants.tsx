
import { CauseArea, OpportunityType, UserRole, Certificate, Contribution, VolunteerImpact } from './types';

export const SKILLS_LIST = [
  'Teaching', 'Content Writing', 'Graphic Design', 'Social Media', 
  'Data Entry', 'First Aid', 'Fundraising', 'Event Planning', 
  'Web Development', 'Legal Aid', 'Mental Health Counseling'
];

export const MOCK_CERTIFICATES: Certificate[] = [
  {
    id: 'cert_1',
    volunteerId: 'vol_1',
    ngoName: 'Green Earth Foundation',
    opportunityTitle: 'Climate Action Awareness Campaign',
    issueDate: '2024-10-12',
    certificateUrl: '#'
  },
  {
    id: 'cert_2',
    volunteerId: 'vol_1',
    ngoName: 'Education First',
    opportunityTitle: 'Digital Literacy for Seniors',
    issueDate: '2024-08-05',
    certificateUrl: '#'
  }
];

export const MOCK_VOLUNTEER_IMPACT: VolunteerImpact[] = [
  {
    id: 'vi_1',
    volunteerId: 'demo_vol',
    volunteerName: 'Alex Rivera',
    ngoName: 'Green Earth Foundation',
    workTitle: 'Annual Charity Marathon Logistics',
    cause: CauseArea.HEALTH,
    fundsRaised: 15400,
    dateCompleted: '2024-10-15'
  },
  {
    id: 'vi_2',
    volunteerId: 'demo_vol',
    volunteerName: 'Priya Sharma',
    ngoName: 'Education First',
    workTitle: 'Rural School Tech Setup',
    cause: CauseArea.EDUCATION,
    fundsRaised: 8900,
    dateCompleted: '2024-09-22'
  },
  {
    id: 'vi_3',
    volunteerId: 'vol_demo_2',
    volunteerName: 'John Doe',
    ngoName: 'Ocean Care',
    workTitle: 'Ocean Plastic Recovery Drive',
    cause: CauseArea.ENVIRONMENT,
    fundsRaised: 4200,
    dateCompleted: '2024-11-05'
  },
  {
    id: 'vi_4',
    volunteerId: 'demo_vol',
    volunteerName: 'Alex Rivera',
    ngoName: 'Child Rights Global',
    workTitle: 'Digital Fundraising Campaign',
    cause: CauseArea.POVERTY,
    fundsRaised: 12500,
    dateCompleted: '2024-11-18'
  }
];

export const MOCK_CONTRIBUTIONS: Contribution[] = [
  {
    id: 'cont_1',
    volunteerId: 'vol_1',
    title: 'Beach Cleanup Drive',
    ngoName: 'Ocean Care',
    date: '2024-11-15',
    hours: 4,
    points: 120
  },
  {
    id: 'cont_2',
    volunteerId: 'vol_1',
    title: 'Content Strategy for Fundraising',
    ngoName: 'Child Rights Global',
    date: '2024-11-02',
    hours: 10,
    points: 300
  },
  {
    id: 'cont_3',
    volunteerId: 'vol_1',
    title: 'Soup Kitchen Service',
    ngoName: 'Food for Souls',
    date: '2024-10-20',
    hours: 6,
    points: 180
  }
];

export const INITIAL_NGO_DATA = [
  {
    id: 'ngo_1',
    name: 'Green Earth Foundation',
    email: 'contact@greenearth.org',
    role: UserRole.NGO,
    isVerified: true,
    regNumber: 'NGO-2023-991',
    avatar: 'https://picsum.photos/seed/green/200'
  },
  {
    id: 'ngo_2',
    name: 'Care For All',
    email: 'info@careforall.io',
    role: UserRole.NGO,
    isVerified: false,
    regNumber: 'NGO-2024-102',
    avatar: 'https://picsum.photos/seed/care/200'
  }
];

export const INITIAL_OPPORTUNITIES = [
  {
    id: 'op_1',
    ngoId: 'ngo_1',
    ngoName: 'Green Earth Foundation',
    ngoLogo: 'https://picsum.photos/seed/green/200',
    title: 'Urban Tree Plantation Drive',
    description: 'We are looking for enthusiastic volunteers to help us plant 500 trees in the downtown area. Tools and refreshments will be provided.',
    type: OpportunityType.VOLUNTEER,
    cause: CauseArea.ENVIRONMENT,
    skills: ['Social Media', 'Event Planning'],
    location: 'New York, NY',
    isRemote: false,
    duration: '1 Day',
    deadline: '2024-12-25',
    createdAt: '2024-11-20',
    applicantsCount: 12
  },
  {
    id: 'op_2',
    ngoId: 'ngo_2',
    ngoName: 'Care For All',
    title: 'Virtual Tutor for Underprivileged Kids',
    description: 'Provide weekly online classes to primary school students in rural areas. Subjects: English and Basic Math.',
    type: OpportunityType.INTERNSHIP,
    cause: CauseArea.EDUCATION,
    skills: ['Teaching', 'English'],
    location: 'Remote',
    isRemote: true,
    duration: '3 Months',
    deadline: '2024-12-30',
    createdAt: '2024-11-21',
    applicantsCount: 8
  },
  {
    id: 'op_3',
    ngoId: 'ngo_1',
    ngoName: 'Green Earth Foundation',
    title: 'Graphic Design for Awareness Campaign',
    description: 'Help us design posters and social media graphics for our upcoming Climate Action week.',
    type: OpportunityType.VOLUNTEER,
    cause: CauseArea.ENVIRONMENT,
    skills: ['Graphic Design'],
    location: 'Remote',
    isRemote: true,
    duration: '2 Weeks',
    deadline: '2024-12-15',
    createdAt: '2024-11-22',
    applicantsCount: 5
  }
];
