import { TeamMember } from "@/types";

export const teamMembers: TeamMember[] = [
  {
    id: "pranay-raj",
    name: "Dr. Pranay Raj",
    role: "Founder & Lead Physiotherapist",
    specialization: [
      "Neck Pain",
      "Back Pain",
      "Paralysis Recovery",
      "Post-Operation Recovery",
    ],
    qualification: "BPT, MPT (Neurology)",
    certifications: [
      "Certified Manual Therapist",
      "Certified Cupping Therapist",
      "Certified Dry Needling Therapist",
      "Member of Delhi Association of Physiotherapist",
    ],
    experience: "5 years",
    image: "/team/dr-pranay.jpg",
    bio: "Dr. Pranay Raj (BPT, MPT in Neurology) is the founder and lead physiotherapist at THEREPHIC. With 5+ years of clinical experience, he specializes in neck pain, back pain, paralysis recovery, and post-operation rehabilitation.",
  },
];

export function getTeamMemberById(id: string) {
  return teamMembers.find((m) => m.id === id) || null;
}

export function getProvidersForService(serviceId: string) {
  return teamMembers;
}
