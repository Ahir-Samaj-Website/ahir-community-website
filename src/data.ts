export type Member = {
  id: number
  initials: string
  name: string
  role: string
  location: string
  nativePlace: string
  family: string
  phone?: string
  email?: string
  bio: string
  color: string
  verified: boolean
  interests: string[]
}

export const members: Member[] = [
  { id: 1, initials: 'RP', name: 'Rajesh Patel', role: 'Business owner', location: 'Gotri, Vadodara', nativePlace: 'Madhapar, Kutch', family: 'Patel family', phone: '+91 98250 22418', email: 'rajesh.patel@example.com', bio: 'Building local businesses and helping young people in Vadodara find their first opportunity.', color: '#d8e1ce', verified: true, interests: ['Business', 'Mentoring'] },
  { id: 2, initials: 'NS', name: 'Nisha Solanki', role: 'Architect', location: 'Alkapuri, Vadodara', nativePlace: 'Gondal, Rajkot', family: 'Solanki family', email: 'nisha.solanki@example.com', bio: 'Vadodara-based architect, heritage enthusiast and volunteer for community education initiatives.', color: '#f3d2bc', verified: true, interests: ['Architecture', 'Heritage'] },
  { id: 3, initials: 'KM', name: 'Karan Makwana', role: 'Software engineer', location: 'Sama, Vadodara', nativePlace: 'Junagadh, Gujarat', family: 'Makwana family', phone: '+91 98790 11672', bio: 'Technology professional who connects Vadodara students with mentors in the industry.', color: '#cbdce3', verified: true, interests: ['Technology', 'Education'] },
  { id: 4, initials: 'PB', name: 'Priya Bharwad', role: 'Doctor', location: 'Manjalpur, Vadodara', nativePlace: 'Botad, Gujarat', family: 'Bharwad family', bio: 'Family physician and community health volunteer. Contact details are shared with connections only.', color: '#e7d7ae', verified: true, interests: ['Healthcare', 'Volunteering'] },
  { id: 5, initials: 'MJ', name: 'Meera Jadeja', role: 'Educator', location: 'Karelibaug, Vadodara', nativePlace: 'Morbi, Gujarat', family: 'Jadeja family', phone: '+91 97240 44391', email: 'meera.jadeja@example.com', bio: 'Teacher, reader and organiser of Gujarati language programmes for Vadodara’s next generation.', color: '#e7c7d0', verified: true, interests: ['Education', 'Language'] },
  { id: 6, initials: 'DV', name: 'Dhruv Vaghela', role: 'Civil engineer', location: 'Waghodia Road, Vadodara', nativePlace: 'Bhavnagar, Gujarat', family: 'Vaghela family', email: 'dhruv.vaghela@example.com', bio: 'Civil engineer and weekend sports organiser for young community members in Vadodara.', color: '#d5d0e4', verified: false, interests: ['Engineering', 'Sports'] },
]

export const familyMembers = [
  { initials: 'KP', name: 'Keshav Patel', relation: 'Grandfather', years: '1942 – 2019', color: '#e0ccb0' },
  { initials: 'SP', name: 'Shantaben Patel', relation: 'Grandmother', years: '1947', color: '#e2c5b8' },
  { initials: 'RP', name: 'Rajesh Patel', relation: 'Father', years: '1970', color: '#cbdcc2' },
  { initials: 'AP', name: 'Anita Patel', relation: 'Mother', years: '1974', color: '#ead1a8' },
  { initials: 'YP', name: 'Yash Patel', relation: 'You', years: '1998', color: '#bdd3d8' },
  { initials: 'NP', name: 'Neha Patel', relation: 'Sister', years: '2002', color: '#e7c4d0' },
]

export const events = [
  { day: '08', month: 'DEC', title: 'Vadodara community meet', detail: 'An afternoon for local families to meet, share stories and connect.', location: 'Community Hall · Akota', tag: 'In person' },
  { day: '14', month: 'DEC', title: 'Vadodara career mentorship circle', detail: 'A focused session for local students and early professionals.', location: 'Online · Vadodara chapter', tag: 'Online' },
  { day: '22', month: 'DEC', title: 'Family heritage workshop', detail: 'Record your family tree and preserve stories for the next generation.', location: 'Community Hall · Gotri', tag: 'Workshop' },
]
