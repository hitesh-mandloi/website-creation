import type { Metadata } from "next";
import RegistrationForm from "@/components/forms/RegistrationForm";
import { UserPlus } from "lucide-react";

export const metadata: Metadata = {
  title: "Register",
  description: "Register as a new resident in our community.",
};

export default function RegisterPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
          <UserPlus className="h-8 w-8 text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Resident Registration</h1>
        <p className="text-gray-600 mt-2">
          Fill out the form below to register as a community member. Your registration will be
          reviewed and approved by the community management.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
        <RegistrationForm />
      </div>
    </div>
  );
}
