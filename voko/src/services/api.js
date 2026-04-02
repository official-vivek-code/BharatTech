// Mock API to return mock courses and data

export const getCourses = async () => {
  return [
    {
      id: 'c1',
      title: 'Communication Skills Level 1',
      description: 'Improve spoken English and basic pronunciation.',
      duration: '4 Weeks',
    },
    {
      id: 'c2',
      title: 'Digital Literacy for Independence',
      description: 'Learn to use screen readers and basic computer operations.',
      duration: '6 Weeks',
    },
    {
      id: 'c3',
      title: 'Customer Support Training',
      description: 'Vocational training for BPO and customer service roles.',
      duration: '8 Weeks',
    }
  ];
};

export const getExpertSessions = async () => {
  return [
    {
      id: 's1',
      expert: 'Dr. Anita Sharma',
      topic: 'Career Guidance and Skill Building',
      time: 'Today, 4:00 PM'
    }
  ];
};
