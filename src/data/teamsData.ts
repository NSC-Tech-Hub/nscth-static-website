
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Oliver Warlick",
    role: "Technical Product Manager",
    bio: "Oliver contributes to the NSC Tech Hub team through collaboration, development, and technical problem-solving.",
    image: "/images/oliver-warlick.jpg",
    imageAlt: "Oliver Warlick",
  },
];
