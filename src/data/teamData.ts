export type Department = "Creative" | "Business" | "Technical";

export interface TeamMember {
  name: string;
  role: string;
  department: Department;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface TeamSection {
  section: string;
  subtitle?: string;
  members: TeamMember[];
}

export const teamSections: TeamSection[] = [
  {
    section: "Faculty & Leadership",
    subtitle: "Faculty advisors and program directors guiding NSC Tech Hub.",
    members: [
      {
        name: "Biruk Beyene",
        role: "Software Engineer & Teaching Assistant",
        department: "Technical",
        bio: "Biruk Beyene is a software engineer who builds secure, well-tested web, mobile, and desktop applications, from data model and API design through deployment. With a core stack of TypeScript, React, Next.js, NestJS, and PostgreSQL, Biruk also applies AI to practical problems through agentic workflows, local language models, and Model Context Protocol (MCP) integrations. As a Teaching Assistant at North Seattle College, Biruk mentors capstone teams on application architecture and database security and teaches data structures and algorithms. Biruk holds a Bachelor of Applied Science in Application Development from North Seattle College.",
        image: "/images/team/biruk-beyene.jpg",
        imageAlt: "Photo of Biruk Beyene",
      },
    ],
  },
  {
    section: "Program Management",
    subtitle: "Product strategy, client coordination, and delivery oversight.",
    members: [
      {
        name: "Oliver Warlick",
        role: "Technical Product Manager",
        department: "Technical",
        bio: "Oliver Warlick is a senior in the BAS Application Development program at North Seattle College (Class of 2027). He leads product planning and cross-functional delivery at NSC Tech Hub while preparing for roles in technical program management and software engineering.",
        image: "/images/team/oliver-warlick.jpg",
        imageAlt: "Photo of Oliver Warlick",
      },
    ],
  },
  {
    section: "Developers",
    members: [
      {
        name: "Mark Yosinao",
        role: "Software Application Developer",
        department: "Technical",
        bio: "Mark Yosinao is a student in the BAS Application Development program at North Seattle College (Class of 2027). He focuses on full-stack web development and building modern, reliable web applications for NSC Tech Hub clients.",
        image: "/images/team/mark-yosinao.jpg",
        imageAlt: "Photo of Mark Yosinao",
      },
      {
        name: "Bashir Abdulkadir",
        role: "Student Developer",
        department: "Technical",
        bio: "Bashir Abdulkadir is a student in the BAS Application Development program at North Seattle College. He enjoys learning new technologies, building practical web applications, and collaborating on real-world client projects through NSC Tech Hub.",
        image: "/images/team/bashir-abdulkadir.jpg",
        imageAlt: "Photo of Bashir Abdulkadir",
      },
      {
        name: "Amde Wubshet",
        role: "Student Developer",
        department: "Technical",
        bio: "Amde Wubshet is a student in the BAS Application Development program at North Seattle College (Class of 2027). He builds web applications and collaborates with interdisciplinary student teams to deliver client solutions at NSC Tech Hub.",
        image: "/images/team/amde-wubshet.jpg",
        imageAlt: "Photo of Amde Wubshet",
      },
      {
        name: "Yisakor Mirany",
        role: "Student Developer",
        department: "Technical",
        bio: "Yisakor Mirany is a student in the BAS Application Development program at North Seattle College with a focus on software engineering and web development. Previously an intern with CodeDay Labs contributing to open-source software, he builds scalable client solutions through NSC Tech Hub.",
        image: "/images/team/yisakor-mirany.jpg",
        imageAlt: "Photo of Yisakor Mirany",
      },
      {
        name: "William Anderson",
        role: "Student Developer",
        department: "Technical",
        bio: "William Anderson is a student in the BAS Application Development program at North Seattle College focusing on full-stack development and software engineering. Through NSC Tech Hub, he collaborates with fellow developers to build practical web applications that solve real-world problems.",
        image: "/images/team/william-anderson.jpg",
        imageAlt: "Photo of William Anderson",
      },
    ],
  },
];
