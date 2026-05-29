import React, { useState } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  role: string;
  qualification: string;
  course: string;
  message: string;
};

export default function RegisterSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    role: "",
    qualification: "",
    course: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name as keyof FormState]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const requiredFields: (keyof FormState)[] = [
    "name",
    "email",
    "phone",
    "role",
    "qualification",
    "course",
  ];

  const isValid = requiredFields.every((key) => form[key]);

  if (!isValid) {
    alert("Please fill all required fields");
    return;
  }

  try {

    const response = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        fullname: form.name,
        email: form.email,
        phone: form.phone,
        role: form.role,
        qualification: form.qualification,
        course: form.course,
        aim: form.message,
      }),
    });

    const data = await response.json();

    console.log(data);

    alert(data.message);

  } catch (error) {

    console.log(error);

    alert("Something went wrong");

  }
};

  return (
    <section id="register" className="bg-[#0b1220] text-white py-20 px-4">
      <div className="max-w-5xl mx-auto">

        {/* SHINING BORDER WRAPPER */}
        <div className="relative p-[2px] rounded-2xl overflow-hidden">

          {/* glowing border */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 animate-borderGlow blur-sm opacity-70"></div>

          {/* inner container */}
          <div className="relative bg-[#0f172a] rounded-2xl p-6 md:p-10">

            {/* heading + paragraph */}
            <div className="text-center mb-8">
                            <h2 className="text-4xl md:text-5xl font-bold">
                Get Started with the{" "}
                <span className="text-cyan-400">GK AI Core <br/> Bootcamp</span> Today
                </h2>
              <p className="mt-3 text-gray-300 text-sm md:text-base max-w-2xl mx-auto">
                Take the step toward becoming a skilled, industry-ready data engineer.
                Work on real projects, learn from experts, and accelerate your career in the data field.
              </p>
            </div>

            {/* form */}
            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid md:grid-cols-3 gap-4">
                <input name="name" placeholder="Full Name*" className="input" onChange={handleChange} />
                <input name="email" placeholder="Email Address*" className="input" onChange={handleChange} />
                <input name="phone" placeholder="Phone Number*" className="input" onChange={handleChange} />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <select name="role" className="input" onChange={handleChange}>
                  <option value="">Current Role / Designation*</option>
                  <option value="Student">Student</option>
                  <option value="Fresher">Fresher</option>
                  <option value="Working Professional">Working Professional</option>
                  <option value="Other">Other</option>
                </select>

                <select name="qualification" className="input" onChange={handleChange}>
                  <option value="">Highest Qualification*</option>
                  <option value="B.Tech / B.E">B.Tech / B.E</option>
                  <option value="M.Tech / M.E">M.Tech / M.E</option>
                  <option value="B.Sc">B.Sc</option>
                  <option value="M.Sc">M.Sc</option>
                  <option value="MCA">MCA</option>
                  <option value="Other">Other</option>
                </select>

                <select name="course" className="input" onChange={handleChange}>
                  <option value="">Select Bootcamp Course*</option>
                  <option value="Data Engineering Fundamentals">Data Engineering Fundamentals</option>
                  <option value="Real-Time Data Processing & Streaming">
                    Real-Time Data Processing & Streaming
                  </option>
                  <option value="AI-Powered Data Automation">AI-Powered Data Automation</option>
                </select>
              </div>

              {/* TEXTAREA FIXED (NO RADIUS) */}
              <textarea
                name="message"
                placeholder="What do you aim to achieve with this Bootcamp?"
                className="input textarea h-34 md:h-40"
                onChange={handleChange}
              />

              {/* BUTTON RIGHT */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 cursor-pointer rounded-full bg-cyan-500 hover:bg-cyan-600 transition"
                >
                  Register
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>

      {/* styles */}
      <style>{`
        .input {
          width: 100%;
          padding: 12px 16px;
          border-radius: 999px;
          background: #111a2e;
          border: 1px solid #2a3550;
          outline: none;
          color: white;
        }

        /* ✅ FIX: textarea no radius */
        .textarea {
          border-radius: 0 !important;
          resize: none;
        }

        @keyframes borderGlow {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(360deg); }
        }

        .animate-borderGlow {
          animation: borderGlow 6s linear infinite;
        }
      `}</style>
    </section>
  );
}