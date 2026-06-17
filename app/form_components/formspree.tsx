"use client";

import React from 'react';
import { useForm, ValidationError } from '@formspree/react';

function ContactFormFormSpree() {
  const [state, handleSubmit] = useForm(process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID!);
  if (state.succeeded) {
      return <p>Thanks for joining!</p>;
  }
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label htmlFor="email">
        Email Address
      </label>
      <input
        id="email"
        type="email" 
        name="email" className="border border-gray-300 p-2 rounded"
      />
      <ValidationError 
        prefix="Email" 
        field="email"
        errors={state.errors}
        className='text-red-500 text-sm'
      />
      <textarea
        id="message"
        name="message"
        className="border border-gray-300 p-2 rounded"
      />
      <ValidationError 
        prefix="Message" 
        field="message"
        errors={state.errors}
        className='text-red-500 text-sm'
      />
      <button type="submit" disabled={state.submitting} className="bg-blue-500 text-white p-2 rounded">
        Submit
      </button>
    </form>
  );
}

function App() {
  return (
    <ContactFormFormSpree />
  );
}

export default App;