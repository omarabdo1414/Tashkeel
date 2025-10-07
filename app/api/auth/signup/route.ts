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
    const { firstName, lastName, email, password, subscribeNewsletter, userType } = await request.json();

    console.log('Signup attempt:', { email, userType });

    // Validate required fields
    if (!firstName || !lastName || !email || !password || !userType) {
      return NextResponse.json(
        { message: 'All fields including user type are required' },
        { status: 400 }
      );
    }

    // Check if user already exists with same email and userType
    const existingUser = users.find(user => user.email === email.toLowerCase() && user.userType === userType);
    if (existingUser) {
      return NextResponse.json(
        { message: `${userType} account with this email already exists` },
        { status: 409 }
      );
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user object
    const newUser = {
      id: (users.length + 1).toString(),
      firstName,
      lastName,
      email: email.toLowerCase(),
      password: hashedPassword,
      userType,
      subscribeNewsletter: subscribeNewsletter || false,
      createdAt: new Date().toISOString(),
      emailVerified: false,
      isActive: true,
    };

    // Save user (in a real app, this would be saved to database)
    users.push(newUser);

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: newUser.id, 
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        userType: newUser.userType
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    // Return success response (excluding password)
    const { password: _, ...userWithoutPassword } = newUser;
    
    console.log('Signup successful for:', email);
    
    return NextResponse.json(
      {
        message: 'Account created successfully',
        user: userWithoutPassword,
        token,
        redirectUrl: userType === 'student' ? '/student/dashboard' : '/teacher/dashboard'
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}