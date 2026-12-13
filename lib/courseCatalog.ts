export type CourseCatalogItem = {
  id: number;
  title: string;
  description: string;
  image: string;
  level: string;
  duration: string;
  technologies: string[];
  category: string;
  price: number;
  popular: boolean;
};

export const courseCatalog: CourseCatalogItem[] = [
  {
    id: 1,
    title: 'Git & GitHub',
    description: 'Learn the essential version-control workflow for collaborating on software projects.',
    image: '/assets/courses/cpp-programming-fundamentals.png',
    level: 'Beginner',
    duration: 'Short course',
    technologies: ['Git', 'GitHub'],
    category: 'Tools',
    price: 249,
    popular: false,
  },
  {
    id: 2,
    title: 'HTML & CSS',
    description: 'Build accessible, responsive web pages with the foundations of the modern web.',
    image: '/assets/courses/web-development-bootcamp.png',
    level: 'Beginner',
    duration: 'Self-paced',
    technologies: ['HTML', 'CSS'],
    category: 'Frontend',
    price: 599,
    popular: false,
  },
  {
    id: 3,
    title: 'JavaScript for Beginners',
    description: 'Learn JavaScript fundamentals and use them to create interactive web experiences.',
    image: '/assets/courses/javascript-for-beginners.png',
    level: 'Beginner',
    duration: 'Self-paced',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    category: 'Frontend',
    price: 799,
    popular: true,
  },
  {
    id: 4,
    title: 'React Basics',
    description: 'Build modern user interfaces with React and understand the core concepts of the library.',
    image: '/assets/courses/react-basics.png',
    level: 'Beginner',
    duration: 'Self-paced',
    technologies: ['React', 'JavaScript'],
    category: 'Frontend',
    price: 799,
    popular: true,
  },
  {
    id: 5,
    title: 'Next.js Frontend',
    description: 'Create fast, production-ready frontend applications with Next.js and React.',
    image: '/assets/courses/nextjs-full-stack-development.png',
    level: 'Intermediate',
    duration: 'Self-paced',
    technologies: ['Next.js', 'React', 'TypeScript'],
    category: 'Frontend',
    price: 899,
    popular: true,
  },
  {
    id: 6,
    title: 'Python Programming',
    description: 'Learn Python fundamentals through practical programming exercises and projects.',
    image: '/assets/courses/python-programming.png',
    level: 'Beginner',
    duration: 'Self-paced',
    technologies: ['Python'],
    category: 'Programming',
    price: 799,
    popular: true,
  },
  {
    id: 7,
    title: 'C++ Fundamentals',
    description: 'Build a strong foundation in C++, object-oriented programming, and core data structures.',
    image: '/assets/courses/cpp-programming-fundamentals.png',
    level: 'Beginner',
    duration: 'Self-paced',
    technologies: ['C++', 'OOP'],
    category: 'Programming',
    price: 799,
    popular: false,
  },
  {
    id: 8,
    title: 'Unity Game Development',
    description: 'Learn the fundamentals of creating 2D and 3D games with Unity and C#.',
    image: '/assets/courses/unity-game-development.png',
    level: 'Intermediate',
    duration: 'Self-paced',
    technologies: ['Unity', 'C#'],
    category: 'Game Development',
    price: 1199,
    popular: true,
  },
];
