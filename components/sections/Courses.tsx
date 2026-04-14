import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, Star, TrendingUp } from 'lucide-react';
import Image from 'next/image';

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
];

export default function Courses() {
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="group overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative border-0 shadow-lg"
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
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.title}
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

              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {course.description}
                </p>

                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {course.students.toLocaleString()} students
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 mr-1 fill-orange-400 text-orange-400" />
                    {course.rating}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {course.technologies.map((tech) => (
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

              <CardFooter className="p-6 pt-0 flex items-center justify-between">
                <div className="text-2xl font-bold text-green-600">
                  {course.price}
                </div>
                <Button 
                  className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6"
                >
                  Enroll Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white rounded-full px-8"
          >
            View All Courses
          </Button>
        </div>
      </div>
    </section>
  );
}