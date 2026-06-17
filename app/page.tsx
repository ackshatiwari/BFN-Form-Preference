import Image from "next/image";
import { Inter } from "next/font/google";
import ContactFormFormSpree from "./form_components/formspree";
import ContactFormResend from "./form_components/resend";


export default function Home() {
  return (
    <>
      <h1 className="text-3xl font-bold underline text-center mt-10">
        My Research on using Formspree vs. Resend vs. a basic Next.js API route
      </h1>
      <div className="flex justify-center mt-10">
        <div className="mr-10">
          <h2 className="text-xl font-bold mb-2">Formspree</h2>
          <ContactFormFormSpree />
        </div>
        <div className="ml-10">
          <h2 className="text-xl font-bold mb-2">Resend</h2>
          <ContactFormResend />
        </div>
      </div>
    </>

  );
}
