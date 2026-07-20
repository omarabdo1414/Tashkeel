import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { courseCatalog } from '@/lib/courseCatalog';
import { Clock, Star, TrendingUp, Users } from 'lucide-react';

export default function CourseCatalogGrid({
  courses = courseCatalog,
  actionHref,
}: {
  courses?: typeof courseCatalog;
  actionHref?: (courseId: number) => string;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {courses.map((course) => (
        <Card
          key={course.id}
          className="group relative flex flex-col overflow-hidden border-0 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
        >
          {course.popular && (
            <div className="absolute left-4 top-4 z-10">
              <Badge className="bg-orange-500 px-3 py-1 font-semibold text-white hover:bg-orange-600">
                <TrendingUp className="mr-1 h-3 w-3" />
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
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <Badge variant="secondary" className="bg-white/20 text-white backdrop-blur-sm">
                  {course.level}
                </Badge>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex-1 p-4">
            <h3 className="mb-2 line-clamp-2 text-lg font-bold text-gray-900 transition-colors group-hover:text-green-600">
              {course.title}
            </h3>
            <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-gray-600">{course.description}</p>

            <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-gray-500">
              <span className="flex items-center">
                <Clock className="mr-1 h-3.5 w-3.5" />
                {course.duration}
              </span>
              <span className="flex items-center">
                <Users className="mr-1 h-3.5 w-3.5" />
                {course.students.toLocaleString()}
              </span>
              <span className="flex items-center">
                <Star className="mr-1 h-3.5 w-3.5 fill-orange-400 text-orange-400" />
                {course.rating}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {course.technologies.slice(0, 3).map((tech) => (
                <Badge key={tech} variant="outline" className="border-green-200 text-xs font-medium text-green-700">
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>

          <CardFooter className="flex items-center justify-between p-4 pt-0">
            <div className="text-xl font-bold text-green-600">{course.price}</div>
            {actionHref ? (
              <Button asChild size="sm" className="rounded-full bg-green-600 px-4 text-white hover:bg-green-700">
                <Link href={actionHref(course.id)}>Enroll Now</Link>
              </Button>
            ) : (
              <Button size="sm" className="rounded-full bg-green-600 px-4 text-white hover:bg-green-700">
                Enroll Now
              </Button>
            )}
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
