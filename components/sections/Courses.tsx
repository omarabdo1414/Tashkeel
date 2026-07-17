'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, Star, TrendingUp } from 'lucide-react';
import Image from 'next/image';

const COLUMNS = 4;
const INITIAL_ROWS = 2;
const ROWS_PER_EXPAND = 2;

const courses = [
  {
    id: 1,
    title: 'Full-Stack Web Development',
    description: 'Master React, Node.js, and PostgreSQL to build modern web applications from scratch.',
    image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Intermediate',
    duration: '12 weeks',
    students: 2840,
    rating: 4.9,
    price: '$299',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'TypeScript'],
    popular: true,
  },
  {
    id: 2,
    title: 'AI & Machine Learning',
    description: 'Learn Python, TensorFlow, and neural networks to build intelligent applications.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Advanced',
    duration: '16 weeks',
    students: 1920,
    rating: 4.8,
    price: '$399',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'Pandas'],
    popular: false,
  },
  {
    id: 3,
    title: 'Mobile App Development',
    description: 'Build cross-platform mobile apps using React Native and modern development practices.',
    image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Beginner',
    duration: '10 weeks',
    students: 3240,
    rating: 4.7,
    price: '$249',
    technologies: ['React Native', 'JavaScript', 'Firebase', 'Expo'],
    popular: false,
  },
  {
    id: 4,
    title: 'DevOps & Cloud Computing',
    description: 'Master Docker, Kubernetes, AWS, and CI/CD pipelines for scalable deployments.',
    image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Advanced',
    duration: '14 weeks',
    students: 1560,
    rating: 4.9,
    price: '$349',
    technologies: ['Docker', 'Kubernetes', 'AWS', 'Jenkins'],
    popular: false,
  },
  {
    id: 5,
    title: 'UI/UX Design Fundamentals',
    description: 'Create beautiful, user-centered interfaces with Figma, design systems, and prototyping.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Beginner',
    duration: '8 weeks',
    students: 4120,
    rating: 4.8,
    price: '$199',
    technologies: ['Figma', 'Prototyping', 'Wireframing', 'Design Systems'],
    popular: false,
  },
  {
    id: 6,
    title: 'Cybersecurity Essentials',
    description: 'Learn ethical hacking, network security, and threat detection to protect digital assets.',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Intermediate',
    duration: '12 weeks',
    students: 1780,
    rating: 4.7,
    price: '$329',
    technologies: ['Pen Testing', 'Network Security', 'Linux', 'Cryptography'],
    popular: false,
  },
  {
    id: 7,
    title: 'Data Science with Python',
    description: 'Analyze data, build visualizations, and create predictive models using Python libraries.',
    image: 'https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Intermediate',
    duration: '14 weeks',
    students: 2650,
    rating: 4.9,
    price: '$349',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    popular: false,
  },
  {
    id: 8,
    title: 'Blockchain Development',
    description: 'Build decentralized applications with Solidity, smart contracts, and Web3 technologies.',
    image: 'https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Advanced',
    duration: '10 weeks',
    students: 980,
    rating: 4.6,
    price: '$379',
    technologies: ['Solidity', 'Ethereum', 'Web3.js', 'Smart Contracts'],
    popular: false,
  },
  {
    id: 9,
    title: 'Game Development with Unity',
    description: 'Create 2D and 3D games using Unity, C#, and modern game design principles.',
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Beginner',
    duration: '16 weeks',
    students: 2340,
    rating: 4.8,
    price: '$289',
    technologies: ['Unity', 'C#', 'Game Design', 'Blender'],
    popular: false,
  },
  {
    id: 10,
    title: 'Cloud Architecture on AWS',
    description: 'Design and deploy scalable cloud solutions using AWS services and best practices.',
    image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Advanced',
    duration: '12 weeks',
    students: 1450,
    rating: 4.9,
    price: '$359',
    technologies: ['AWS', 'Lambda', 'S3', 'CloudFormation'],
    popular: false,
  },
  {
    id: 11,
    title: 'Digital Marketing Mastery',
    description: 'Master SEO, social media marketing, analytics, and content strategy for growth.',
    image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Beginner',
    duration: '8 weeks',
    students: 3890,
    rating: 4.7,
    price: '$179',
    technologies: ['SEO', 'Google Analytics', 'Social Media', 'Content Strategy'],
    popular: false,
  },
  {
    id: 12,
    title: 'iOS Development with Swift',
    description: 'Build native iOS apps with Swift, SwiftUI, and Apple\'s latest development tools.',
    image: 'https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Intermediate',
    duration: '14 weeks',
    students: 1670,
    rating: 4.8,
    price: '$319',
    technologies: ['Swift', 'SwiftUI', 'Xcode', 'Core Data'],
    popular: false,
  },
  {
    id: 13,
    title: 'Backend Engineering with Go',
    description: 'Build high-performance APIs and microservices using Go and modern backend patterns.',
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Advanced',
    duration: '10 weeks',
    students: 1120,
    rating: 4.7,
    price: '$299',
    technologies: ['Go', 'gRPC', 'PostgreSQL', 'Redis'],
    popular: false,
  },
  {
    id: 14,
    title: 'Product Management Bootcamp',
    description: 'Learn product strategy, roadmapping, user research, and agile delivery frameworks.',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Intermediate',
    duration: '8 weeks',
    students: 2210,
    rating: 4.8,
    price: '$249',
    technologies: ['Agile', 'User Research', 'Roadmapping', 'Analytics'],
    popular: false,
  },
  {
    id: 15,
    title: 'Flutter Cross-Platform Apps',
    description: 'Develop beautiful mobile apps for iOS and Android with a single Flutter codebase.',
    image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Beginner',
    duration: '12 weeks',
    students: 1980,
    rating: 4.7,
    price: '$269',
    technologies: ['Flutter', 'Dart', 'Firebase', 'REST APIs'],
    popular: false,
  },
  {
    id: 16,
    title: 'SQL & Database Design',
    description: 'Master relational databases, complex queries, optimization, and schema design.',
    image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800',
    level: 'Beginner',
    duration: '6 weeks',
    students: 4560,
    rating: 4.9,
    price: '$149',
    technologies: ['SQL', 'PostgreSQL', 'MySQL', 'Database Design'],
    popular: false,
  },
];

export default function Courses() {
  const [visibleRows, setVisibleRows] = useState(INITIAL_ROWS);

  const visibleCount = Math.min(visibleRows * COLUMNS, courses.length);
  const visibleCourses = courses.slice(0, visibleCount);
  const hasMoreCourses = visibleCount < courses.length;

  const handleViewMore = () => {
    setVisibleRows((prev) => prev + ROWS_PER_EXPAND);
  };

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Top Courses
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully crafted courses designed to take you from beginner to professional.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {visibleCourses.map((course) => (
            <Card
              key={course.id}
              className="group overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative border-0 shadow-lg flex flex-col"
            >
              {course.popular && (
                <div className="absolute top-4 left-4 z-10">
                  <Badge className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-3 py-1">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="p-0">
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.title}
                    width={500}
                    height={500}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Badge variant="secondary" className="text-white bg-white/20 backdrop-blur-sm">
                      {course.level}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed line-clamp-2">
                  {course.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-3 text-xs text-gray-500">
                  <div className="flex items-center">
                    <Clock className="h-3.5 w-3.5 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-3.5 w-3.5 mr-1" />
                    {course.students.toLocaleString()}
                  </div>
                  <div className="flex items-center">
                    <Star className="h-3.5 w-3.5 mr-1 fill-orange-400 text-orange-400" />
                    {course.rating}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {course.technologies.slice(0, 3).map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs font-medium border-green-200 text-green-700"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="p-4 pt-0 flex items-center justify-between">
                <div className="text-xl font-bold text-green-600">
                  {course.price}
                </div>
                <Button
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 text-white rounded-full px-4"
                >
                  Enroll Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {hasMoreCourses && (
          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              onClick={handleViewMore}
              className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white rounded-full px-8"
            >
              View More Courses
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
