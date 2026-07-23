import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Full-Stack Developer at Google',
    image: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
    quote: 'EDS transformed my career. The project-based approach helped me build a portfolio that landed me my dream job at Google.',
    rating: 5,
    verified: true,
  },
  {
    id: 2,
    name: 'Marcus Johnson',
    role: 'AI Engineer at Tesla',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
    quote: 'The AI course was exceptional. The instructors are world-class, and the hands-on projects prepared me for real industry challenges.',
    rating: 5,
    verified: true,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Mobile Developer at Airbnb',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
    quote: 'I went from zero coding experience to building mobile apps professionally. The structured learning path made all the difference.',
    rating: 5,
    verified: true,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-green-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of successful graduates who transformed their careers with EDS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white border-0 shadow-lg"
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Quote className="h-8 w-8 text-green-500 mb-4" />
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  &quot;{testimonial.quote}&quot;
                </p>

                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-orange-400 text-orange-400"
                    />
                  ))}
                </div>

                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 flex items-center">
                      {testimonial.name}
                      {testimonial.verified && (
                        <Badge
                          variant="secondary"
                          className="ml-2 text-xs bg-green-100 text-green-800"
                        >
                          Verified Graduate
                        </Badge>
                      )}
                    </h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}