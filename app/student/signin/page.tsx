import Navbar from '@/components/sections/Navbar';
import StudentSignInForm from './StudentSignInForm';

export default function StudentSignInPage() {
  return <StudentSignInForm navbar={<Navbar />} />;
}
