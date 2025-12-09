'use client';

import React, { useState } from 'react';
import EmailEntryCard from '../components/onboarding/EmailEntryCard';

export default function Home() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <EmailEntryCard
        onSsoRedirect={(email: string) => {
          console.log('SSO redirect for:', email);
          // Handle SSO redirect logic here
        }}
        onNext={(email: string) => {
          window.location.href = `/onboarding/otp?email=${encodeURIComponent(email)}`;
        }}
      />
    </div>
  );
}
