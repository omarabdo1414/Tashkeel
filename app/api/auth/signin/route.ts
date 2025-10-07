import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Mock users database - in production, this would be a real database
const users: any[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'student@example.com',
    password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg/9qm', // password123
    userType: 'student',
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    firstName: 'Dr. Sarah',
    lastName: 'Johnson',
    email: 'teacher@example.com',
    password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg/9qm', // password123
    userType: 'teacher',
    isActive: true,
    createdAt: new Date().toISOString(),
  }
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, rememberMe, userType } = body;

    console.log('Sign-in attempt:', { email, userType });

    // Validate required fields
    if (!email || !password || !userType) {
      return NextResponse.json(
        { message: 'Email, password, and user type are required' },
        { status: 400 }
      );
    }

    // Find user by email and userType
    const user = users.find(u => u.email === email.toLowerCase() && u.userType === userType);
    if (!user) {
      console.log('User not found:', { email, userType });
      return NextResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Check if user is active
    if (!user.isActive) {
      return NextResponse.json(
        { message: 'Account has been deactivated. Please contact support.' },
        { status: 401 }
      );
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      console.log('Invalid password for user:', email);
      return NextResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Generate JWT token
    const tokenExpiry = rememberMe ? '30d' : '7d';
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        userType: user.userType
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: tokenExpiry }
    );

    // Update last login
    user.lastLogin = new Date().toISOString();

    // Return success response (excluding password)
    const { password: _, ...userWithoutPassword } = user;
    
    console.log('Sign-in successful for:', email);
    
    const response = NextResponse.json(
      {
        message: 'Signed in successfully',
        user: userWithoutPassword,
        token,
        redirectUrl: userType === 'student' ? '/student/dashboard' : '/teacher/dashboard'
      },
      { status: 200 }
    );

    // Set HTTP-only cookie for token
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: rememberMe ? 30 * 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000, // 30 days or 7 days
    });

    return response;

  } catch (error) {
    console.error('Signin error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}