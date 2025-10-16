type Leader = {
  id: string;
  name: string;
  title: string;
  description: string;
  bio: string[];
  education: string[];
  experience: string[];
  linkedin?: string;
  twitter?: string;
  email?: string;
};

export const leaders: Record<string, Leader> = {
  'gopi': {
    id: 'gopi',
    name: 'Gopi',
    title: 'Chief Executive Officer',
    description: 'With extensive experience in educational technology, Gopi leads our vision to transform education through innovative technology solutions.',
    bio: [
      'Gopi is a visionary leader with extensive experience in the edtech industry. His passion for transforming education through technology has been the driving force behind Visdom waves\' innovative learning solutions.',
      'Under his leadership, the company has focused on creating AI-powered educational tools that make learning more accessible and effective for students across various educational boards.'
    ],
    education: [
      'Advanced studies in Educational Technology',
      'Leadership in Technology Innovation'
    ],
    experience: [
      'Chief Executive Officer, Visdom waves (Present)',
      'Educational Technology Consultant',
      'Product Development in EdTech'
    ],
    linkedin: 'https://linkedin.com/in/gopi-visdomwavess',
    email: 'gopi@visdomwavess.com'
  },
  'viswanath-sir': {
    id: 'viswanath-sir',
    name: 'Viswanath Sir',
    title: 'Chief Technology Officer',
    description: 'Viswanath Sir oversees all technical aspects of our platform, ensuring cutting-edge solutions that enhance learning experiences.',
    bio: [
      'Viswanath Sir brings deep technical expertise and educational insight to Visdom waves. His extensive background in both technology and education makes him uniquely qualified to lead our technical initiatives.',
      'He is responsible for architecting and implementing the AI-powered learning systems that form the core of our educational platform.'
    ],
    education: [
      'Advanced Degree in Computer Science',
      'Specialization in Artificial Intelligence',
      'Educational Technology Certification'
    ],
    experience: [
      'Chief Technology Officer, Visdom waves (Present)',
      'Senior Software Architect',
      'AI/ML Engineering Lead',
      'Educational Software Development'
    ],
    linkedin: 'https://linkedin.com/in/viswanath-visdomwavess',
    email: 'viswanath@visdomwavess.com'
  },
  'michael-chen': {
    id: 'michael-chen',
    name: 'Michael Chen',
    title: 'Chief Learning Officer',
    description: 'Michael brings pedagogical expertise to ensure our solutions align with educational best practices and learning outcomes.',
    bio: ['Bio details for Michael Chen'],
    education: ['Education details'],
    experience: ['Experience details']
  },
  'priya-patel': {
    id: 'priya-patel',
    name: 'Priya Patel',
    title: 'Head of Product',
    description: 'Priya leads our product development, translating educational needs into innovative digital learning solutions.',
    bio: ['Bio details for Priya Patel'],
    education: ['Education details'],
    experience: ['Experience details']
  },
  'david-kim': {
    id: 'david-kim',
    name: 'David Kim',
    title: 'Chief Operations Officer',
    description: 'David ensures operational excellence across all departments, driving efficiency and growth.',
    bio: ['Bio details for David Kim'],
    education: ['Education details'],
    experience: ['Experience details']
  },
  'emily-rodriguez': {
    id: 'emily-rodriguez',
    name: 'Emily Rodriguez',
    title: 'Chief Marketing Officer',
    description: 'Emily leads our marketing strategy, connecting educators and institutions with our transformative solutions.',
    bio: ['Bio details for Emily Rodriguez'],
    education: ['Education details'],
    experience: ['Experience details']
  }
};
