export type Classroom = {
  slug: string;
  title: string;
  summary: string;
  offers: string[];
  engage: string[];
  develop: string[];
  nextStepTitle: string;
  nextStep: string[];
};

export const classrooms: Classroom[] = [
  {
    slug: 'infants',
    title: 'Infants',
    summary:
      'In our infant classroom we plant the seeds of learning by creating a safe, nurturing, and trusting environment. Our teachers cater to the individual needs of each child, so your infant can grow to their fullest potential.',
    offers: [
      'An experienced and loving staff',
      'Personalized daily schedules for feeding, sleeping, and activities',
      'Age-specific classrooms to focus on individual goals',
      'Individualized cribs and safe sleeping practice',
    ],
    engage: [
      'Explorative tummy-time',
      'Sitting, crawling, and walking activities',
      'Sensory play',
      'Sign-language development to express needs and wants',
    ],
    develop: [
      'Begin eating solid foods',
      'Learn to hold a bottle and self-feed',
      'Transition from bottles to cups',
      'Recognize familiar faces',
    ],
    nextStepTitle: 'Prepared for the next classroom',
    nextStep: [
      'Confident use of newly acquired skills',
      'Eating with peers during school-wide mealtimes',
      'Adjusting to a classroom schedule',
      'Transitioning from cribs to cots',
    ],
  },
  {
    slug: 'pretoddler',
    title: 'PreToddler',
    summary:
      'As development continues through the beginning years, the PreToddler classroom promotes a smooth transition from infant to young child.',
    offers: [
      'An experienced and loving staff',
      'Classroom schedule including visits to the sensory room and atrium',
      'Age-specific playground',
      'Introduction of small-group center play',
    ],
    engage: [
      'Self-guided play',
      'Tumbling and physical activities',
      'Introduction to the phonics program',
      'Shape and color recognition',
    ],
    develop: [
      'Skills to take turns and share with peers',
      'Table manners and healthy eating habits',
      'Successful use of utensils',
      'Learning to resolve conflicts',
    ],
    nextStepTitle: 'Ready for Toddler',
    nextStep: [
      'Begin potty training when the child shows interest',
      'Engage in longer small-group center play',
      'Enhance self-help skills',
      'Participate in more enrichment activities',
    ],
  },
  {
    slug: 'toddler',
    title: 'Toddler',
    summary:
      'Our Toddler classrooms build on earlier skills and begin to shape young preschoolers. As children gain confidence in their abilities, they can truly start to grow.',
    offers: [
      'An experienced and loving staff',
      'Increased opportunities for decision making',
      'Additional enrichment programs',
      'A supportive classroom to foster independence and growth',
    ],
    engage: [
      'Discovery play and learning through experimentation',
      'Additional components of the phonics program',
      'Artistic expression through process art',
      'Imaginative play to represent familiar routines',
    ],
    develop: [
      'Use cups in place of a sippy cup',
      'Continue focus on table manners and nutrition',
      'Gain independence in the restroom',
      'Build social relationships and conflict-resolution strategies',
    ],
    nextStepTitle: 'Preschool preparation',
    nextStep: [
      'Using the restroom independently',
      'Developed learning preferences and desires',
      'Moving toward associative play and away from parallel play',
      'Readiness for the preschool curriculum',
    ],
  },
  {
    slug: 'preschool',
    title: 'Preschool',
    summary:
      'Once children enter the Preschool Program, they become focused on preparing for kindergarten. Preschoolers have gained enough skills, confidence, and experience to begin putting everything into action.',
    offers: [
      'Experienced and degreed staff',
      'Additional learning centers',
      'More enrichment programs',
      'Access to Technology and Art rooms',
    ],
    engage: [
      'More small-group learning opportunities',
      'Individualized lessons focused on each child’s developmental needs',
      'Participation in the full phonics program',
      'Practice with handwriting, letter recognition, and scissor use',
    ],
    develop: [
      'Sharpen self-help skills such as zipping jackets and post-meal clean-up',
      'Build character traits',
      'Participate in cooperative play',
      'Learn strategies to problem solve',
    ],
    nextStepTitle: 'Transitioning to Pre-Kindergarten',
    nextStep: [
      'Confidence to explore and experiment with materials',
      'Social connections with peers',
      'Focus on kindergarten readiness—academics and social relationships',
      'Opportunities to develop leadership skills',
    ],
  },
  {
    slug: 'pre-k',
    title: 'Pre-K',
    summary:
      'As children enter Pre-K, preparation for kindergarten goes into high gear. Our goal is to grow well-rounded, confident learners ready to put acquired skills to use.',
    offers: [
      'Supportive, experienced, educated staff',
      'Classroom environment conducive to self-guided learning',
      'Access to the maximum number of enrichments and all resource rooms',
      'Transitioning out of nap to prepare for an all-school-day schedule',
    ],
    engage: [
      'Collaborative learning opportunities',
      'Small-group learning centers',
      'Reading development with sight words and early reader books',
      'Real-life writing opportunities',
    ],
    develop: [
      'Practice independence',
      'Develop character traits',
      'Attempt to solve peer conflicts with less adult assistance',
      'Exhibit manners and proper communication skills',
    ],
    nextStepTitle: 'Developing a kindergartener',
    nextStep: [
      'Confidence to enter public school with skills from our program',
      'Creative thinkers who apply learning concepts to new areas',
      'Leadership through service and example',
      'Strong foundational literacy and social readiness',
    ],
  },
  {
    slug: 'transitional-kindergarten',
    title: 'Transitional Kindergarten',
    summary:
      'Transitional Kindergarten serves children who turn 5 within the first few months after the school year begins and miss the public kindergarten cutoff—while still working on kindergarten goals.',
    offers: [
      'Experienced, highly educated staff',
      'Classroom designed for independent and small-group learning',
      'Integration with the School-Age program and rotations',
      'Participation in Summer Camp',
    ],
    engage: [
      'Self-guided learning',
      'Practice and development of reading skills',
      'Collaborative projects',
      'STEAM activities and rotations to the Technology Lab and Art Room',
    ],
    develop: [
      'Use social skills to solve conflicts with peers',
      'Practice character traits with an emphasis on integrity',
      'Exhibit leadership qualities',
      'Use manners and communicate respectfully',
    ],
    nextStepTitle: 'Entering kindergarten',
    nextStep: [
      'Confidence in academics and social interactions',
      'Familiarity with routines and schedules',
      'Self-help skills for maximum independence',
      'Ready for the public kindergarten day',
    ],
  },
  {
    slug: 'school-age',
    title: 'School Age',
    summary:
      'Our School Age program provides care outside the public school day. Hours vary based on your child’s elementary school; in some instances we provide before-school care. Eligible children may also enroll in Summer Camp.',
    offers: ['Homework support', 'Theme-based projects', 'Outdoor time', 'Afternoon snack'],
    engage: [
      'Multi-day projects',
      'Activities that use skills from public school and our program',
      'Rotations to the Art Room, Technology Lab, and Atrium',
      'Reading skill development, including school reading requirements through RAZ-Kids',
    ],
    develop: [
      'Cooperative play, sharing, and taking turns',
      'Demonstrate character traits and explain why they matter',
      'Use manners and communicate effectively',
      'Solve peer conflicts with limited or no adult intervention',
    ],
    nextStepTitle: 'Graduating the program',
    nextStep: [
      'Confidence communicating and working with peers',
      'Strong homework and time-management habits',
      'Continued desire for learning beyond the school day',
      'Ready for middle school independence',
    ],
  },
];

export function getClassroom(slug: string) {
  return classrooms.find((c) => c.slug === slug);
}
