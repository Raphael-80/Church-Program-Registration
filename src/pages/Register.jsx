// // src/pages/Register.jsx
// import { useState } from "react";

// export default function Register() {
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e) => {
//     setSubmitted(true);
//   };

//   return (
//     <div className="flex flex-col items-center p-8">
//       <h2 className="text-3xl font-bold mb-6">Church Registration Form</h2>
//       {!submitted ? (
//         <form
//           action="https://formspree.io/f/myzrjdvg" // <-- Replace with your Formspree endpoint
//           method="POST"
//           className="w-full max-w-md flex flex-col gap-4"
//           onSubmit={handleSubmit}
//         >
//           <input
//             type="text"
//             name="fullName"
//             placeholder="Full Name"
//             className="border border-gray-300 p-2 rounded"
//             required
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             className="border border-gray-300 p-2 rounded"
//             required
//           />
//           <input
//             type="tel"
//             name="phone"
//             placeholder="Phone Number"
//             className="border border-gray-300 p-2 rounded"
//             required
//           />
//           <input
//             type="number"
//             name="age"
//             placeholder="Age"
//             className="border border-gray-300 p-2 rounded"
//             required
//           />
//           <textarea
//             name="message"
//             placeholder="Prayer Request (optional)"
//             className="border border-gray-300 p-2 rounded"
//           ></textarea>
//           <button
//             type="submit"
//             className="bg-blue-700 text-white p-2 rounded hover:bg-blue-600 transition"
//           >
//             Register
//           </button>
//         </form>
//       ) : (
//         <div className="text-center">
//           <h3 className="text-2xl font-bold mb-2">Thank you for registering!</h3>
//           <p>We will get in touch with you soon.</p>
//         </div>
//       )}
//     </div>
//   );
// }

// import React from 'react';
// import { useForm, ValidationError } from '@formspree/react';

// function ContactForm() {
//   const [state, handleSubmit] = useForm("myzrjdvg");
//   if (state.succeeded) {
//       return <p>Thanks for joining!</p>;
//   }
//   return (
//     <form onSubmit={handleSubmit}>
//       <label htmlFor="email">
//         Email Address
//       </label>
//       <input
//         id="email"
//         type="email" 
//         name="email"
//       />
//       <ValidationError 
//         prefix="Email" 
//         field="email"
//         errors={state.errors}
//       />
//       <textarea
//         id="message"
//         name="message"
//       />
//       <ValidationError 
//         prefix="Message" 
//         field="message"
//         errors={state.errors}
//       />
//       <button type="submit" disabled={state.submitting}>
//         Submit
//       </button>
//     </form>
//   );
// }

// export default ContactForm;

import { useForm, ValidationError } from '@formspree/react';

export default function Register() {
  const [state, handleSubmit] = useForm("myzrjdvg"); // <-- replace with actual ID

  if (state.succeeded) {
    return (
      <p className="text-center mt-10 text-green-600 text-lg font-medium">
        Thank you for registering! We’ll reach out soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 flex flex-col gap-4">

      {/* NAME */}
      <label htmlFor="name" className="font-semibold">Full Name</label>
      <input
        id="name"
        type="text"
        name="name"
        className="border border-gray-300 p-2 rounded"
        required
      />
      <ValidationError prefix="Name" field="name" errors={state.errors} />


      {/* DEPARTMENT */}
      <label htmlFor="department" className="font-semibold">Department</label>
      <input
        id="department"
        type="text"
        name="department"
        className="border border-gray-300 p-2 rounded"
        required
      />
      <ValidationError prefix="Department" field="department" errors={state.errors} />


      {/* PHONE NUMBER */}
      <label htmlFor="phone" className="font-semibold">Phone Number</label>
      <input
        id="phone"
        type="tel"
        name="phone"
        className="border border-gray-300 p-2 rounded"
        required
      />
      <ValidationError prefix="Phone" field="phone" errors={state.errors} />


      {/* EMAIL */}
      <label htmlFor="email" className="font-semibold">Email Address</label>
      <input
        id="email"
        type="email"
        name="email"
        className="border border-gray-300 p-2 rounded"
        required
      />
      <ValidationError prefix="Email" field="email" errors={state.errors} />


      {/* MESSAGE */}
      <label htmlFor="message" className="font-semibold">Message</label>
      <textarea
        id="message"
        name="message"
        className="border border-gray-300 p-2 rounded h-28"
        placeholder='Expectations for the program'
      />
      <ValidationError prefix="Message" field="message" errors={state.errors} />


      {/* SUBMIT BUTTON */}
      <button
        type="submit"
        disabled={state.submitting}
        className="bg-blue-700 text-white py-2 rounded hover:bg-blue-600 transition"
      >
        {state.submitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
