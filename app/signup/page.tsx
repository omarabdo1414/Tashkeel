import Navbar from '@/components/sections/Navbar';
import SignUpForm from './SignUpForm';

export default function SignUpPage() {
  return <SignUpForm navbar={<Navbar />} />;
}
