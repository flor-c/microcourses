const courses = [
  {
    id: '1',
    title: 'Sourdough Baking at Home',
    shortDescription: 'Learn the art of sourdough baking.',
    description: 'Bake a reliable sourdough loaf at home. Learn the fundamentals of sourdough baking, including starter maintenance, dough fermentation, shaping, and baking techniques to create delicious homemade bread.',
    image: 'https://picsum.photos/seed/sourdough/600/400',
    duration: 8,
    instructor: 'Marta Lindqvist',
    category: 'Food & Cooking',
    modules: [
      {
        title: 'Creating and caring for your starter', duration: 2
      },
      {
        title: 'Mixing and bulk fermentation', duration: 2
      },
      {
        title: 'Shaping and scoring', duration: 2
      },
      {
        title: 'Baking and troubleshooting your loaf', duration: 2
      }
    ],
  },
  {
    id: '2',
    title: 'Conversational Spanish for Beginners',
    shortDescription: 'Start speaking Spanish in everyday situations.',
    description: 'Hold everyday conversations in Spanish with confidence. Immerse yourself in the language and culture through practical exercises and real-life scenarios.',
    image: 'https://picsum.photos/seed/spanish/600/400',
    duration: 30,
    instructor: 'Diego Fernández',
    category: 'Languages',
    modules: [
      {
        title: 'Greetings and introductions', duration: 6
      },
      {
        title: 'Numbers, dates and telling the time', duration: 6
      },
      {
        title: 'Ordering food and drinks', duration: 6
      },
      {
        title: 'Asking for directions and getting around', duration: 6
      },
      {
        title: 'Everyday conversation practice', duration: 6
      }
    ],
  },
  {
    id: '3',
    title: 'Smartphone Photography',
    shortDescription: 'Learn the fundamentals of smartphone photography.',
    description: 'Capture stunning photos with your smartphone. Learn composition, lighting, and editing techniques to improve your mobile photography skills.',
    image: 'https://picsum.photos/seed/photography/600/400',
    duration: 6,
    instructor: 'Aiko Tanaka',
    category: 'Creative Arts',
    modules: [
      {
        title: 'Getting to know your camera app', duration: 1
      },
      {
        title: 'Composition and framing', duration: 2
      },
      {
        title: 'Working with natural light', duration: 2
      },
      {
        title: 'Editing on your phone', duration: 1
      },
    ],
  },
  {
    id: '4',
    title: 'Personal Finance Basics',
    shortDescription: 'Learn the fundamentals of personal finance.',
    description: 'Take control of your financial future. Learn essential money management skills, including budgeting, saving, and investing.',
    image: 'https://picsum.photos/seed/finance/600/400',
    duration: 10,
    instructor: "James O'Connell",
    category: 'Business $ Finance',
    modules: [
      {
        title: 'Building a budget that works', duration: 3
      },
      {
        title: 'Saving and emergency funds', duration: 2
      },
      {
        title: 'Understanding debt and credit', duration: 2
      },
      {
        title: 'Superannuation explained', duration: 3
      },
    ],
  },
  {
    id: '5',
    title: 'Graphic Design Fundamentals',
    shortDescription: 'Learn the basics of graphic design.',
    description: 'Discover the principles of graphic design and how to create visually appealing compositions. From color theory to typography, build your design skills from the ground up.',
    image: 'https://picsum.photos/seed/design/600/400',
    duration: 20,
    instructor: 'Priya Raman',
    category: 'Creative Arts',
    modules: [
      {
        title: 'Design principles', duration: 5
      },
      {
        title: 'Color theory', duration: 5
      },
      {
        title: 'Typography basics', duration: 5
      },
      {
        title: 'Layout and composition', duration: 5
      }
    ],
  },
  {
    id: '6',
    title: 'Introduction to Web Development',
    shortDescription: 'Learn the fundamentals of web development.',
    description: 'Get started with web development. Learn HTML, CSS, and JavaScript to build your first website.',
    image: 'https://picsum.photos/seed/webdev/600/400',
    duration: 40,
    instructor: 'Liam Nguyen',
    category: 'Technology',
    modules: [
      {
        title: 'How the web works', duration: 5
      },
      {
        title: 'HTML Structure', duration: 10
      },
      {
        title: 'Styling with CSS', duration: 12
      },
      {
        title: 'JavaScript Fundamentals', duration: 13
      },
    ],
  },

];

export default courses;

