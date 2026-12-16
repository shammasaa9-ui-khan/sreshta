import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, GraduationCap, Sparkles, Stethoscope } from "lucide-react";
import { doctorsDetails } from "@/src/data/doctors";
import { Container } from "@/src/components/common/Container";

export function generateStaticParams() {
  return doctorsDetails.map((doctor) => ({
    id: String(doctor.id),
  }));
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doctor = doctorsDetails.find((d) => String(d.id) === id);

  if (!doctor) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F8F5EF] pt-28 pb-20">
      <Container>
        <Link
          href="/doctors"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F5D50] hover:text-[#C9A86A] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Doctors
        </Link>

        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="relative w-56 h-72 sm:w-64 sm:h-80 overflow-hidden rounded-[1.5rem] bg-[#F8F5EF] shadow-sm">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 bg-[#F8F5EF] px-4 py-1.5 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span className="text-xs font-bold text-[#1F3D35] tracking-wide">
                  {doctor.experience}
                </span>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h1 className="font-serif text-3xl sm:text-4xl text-[#1F3D35] mb-2">
                {doctor.name}
              </h1>
              <p className="text-xs font-bold tracking-[0.15em] text-[#C9A86A] uppercase mb-6">
                {doctor.designation}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 p-5 rounded-2xl bg-[#F8F5EF]/70">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 bg-white p-2 rounded-lg shrink-0">
                    <Stethoscope className="w-4 h-4 text-[#2F5D50]" />
                  </div>
                  <p className="text-sm text-gray-700 leading-snug">
                    <strong className="text-gray-900 font-semibold block mb-0.5">
                      Specializes in
                    </strong>
                    {doctor.specialization}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 bg-white p-2 rounded-lg shrink-0">
                    <GraduationCap className="w-4 h-4 text-[#2F5D50]" />
                  </div>
                  <p className="text-sm text-gray-700 leading-snug">
                    <strong className="text-gray-900 font-semibold block mb-0.5">
                      Credentials
                    </strong>
                    {doctor.qualifications}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-6">
                <h2 className="font-serif text-2xl text-[#2F5D50] mb-4">
                  About
                </h2>
                <p className="text-base text-gray-600 leading-relaxed whitespace-pre-line">
                  {doctor.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
