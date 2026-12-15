import Pat from "../../public/Pat.jpg";
import Image from "next/image";
import Reveal from "../Reveal";
import icon3 from "../../public/Icon3.svg";
import SASEWebsitePresentation from "../../public/SASEWebsitePresentation.jpg";
import ReliaQuestLab from "../../public/ReliaQuestLab.jpg";
import HackJam from "../../public/HackJam.jpg";

interface Info {
  name: string;
  nickname: string;
  major: string;
  curredu: string;
  pastedu: string;
}

const info: Info = {
  name: "Patcharalak Tulyakul",
  nickname: "Pat",
  major: "Computer Science Major",
  curredu: "3.96 GPA @ University of South Florida | Jan 2026 - Present",
  pastedu:
    "4.00 GPA, Dean's List, Highest Honors @ Hillsborough College | May 2024 - Dec 2025",
};

interface Work {
  work: string;
  role: string;
  time: string;
  desc: string[];
}

const work: Work[] = [
  {
    work: "ReliaQuest, Tampa FL, USA",
    role: "Software Engineering Lab Participant",
    time: "Oct 2026 - Nov 2026",
    desc: [
      "Collaborated with a team of 5 students to redesign GreyMatter Homepage with more customizable and user-based features using React, TypeScript, GraphQL, Java, Claude Code, GitLab, and Jira.",
      "Delivered the product through fast-paced Agile sprints, presented a live demo to ReliaQuest executives, and won first place in the track.",
    ],
  },
  {
    work: "Boromarajonani College of Nursing, Trang, TH",
    role: "ESL Tutor",
    time: "Apr 2022 - Sep 2026",
    desc: [
      "Prepared 200+ undergraduate students for college-level English proficiency exams, increasing pass rates from 40% to 80%.",
      "Designed learner-centered lesson plan strategies and conducted 1-on-1 and small-group online tutoring sessions for international students of diverse age groups and proficiency levels.",
    ],
  },

  {
    work: "Herzing University, Remote, USA",
    role: "Instructional Design Intern",
    time: "June 2026 - Aug 2026",
    desc: [
      "Collaborated with 4+ instructional designers to create learner-centered online courses on Canvas with DesignPlus.",
      "Troubleshot 40+ Canvas courses with UDOIT, resolving 4000+ accessibility issues from 50% to 100%.",
      "Created Copilot AI agents to generate interactive learning materials and engagement strategies.",
    ],
  },

  {
    work: "Freelance, Tampa FL, USA",
    role: "Frontend Developer & Scrum Master",
    time: "Aug 2025 - Jan 2026",
    desc: [
      "Led a cross-functional team of 7 remote full-time developers (front-end, back-end, full stack, and data engineers) to build a responsive flashcard and mock exam website and mobile application for medical students.",
      "Designed UI/UX components in Figma and developed the front-end using React, Vite, TypeScript, and Tailwind CSS.",
      "Implemented Agile/Scrum methodologies to manage sprints across all development stages and multiple time zones using GitLab, Slack, Google Meet, and Jira.",
    ],
  },
];

interface Activities {
  club: string;
  role: string;
  time: string;
  desc: string;
}

const activities: Activities[] = [
  {
    club: "Society of Asian Scientists and Engineers (SASE)",
    role: "Code for Community Project Lead",
    time: "Aug 2026 - Present",
    desc: "Lead a team of 5 students to develop a website for the Society of Asian Scientists and Engineers (SASE) to showcase events and projects. More upcoming projects in Spring 2027.",
  },
  {
    club: "Society of Asian Scientists and Engineers (SASE)",
    role: "Marketing Chair",
    time: "June 2026 - Present",
    desc: "Design promotional posters, edit videos, photograph members and events, manage SASE's social media platforms, and direct marketing strategies and growth.",
  },
  {
    club: "Women in Computer Science and Engineering (WiCSE)",
    role: "Social Media Manager",
    time: "May 2026 - Oct 2026",
    desc: "Managed WiCSE's Instagram, interacted with members and other clubs, and participated in promotional reels to increase WiCSE's visibility and engagement.",
  },
  {
    club: "Rewriting the Code",
    role: "Member",
    time: "May 2026 - Present",
    desc: "",
  },
  {
    club: "Association for Computing Machinery (ACM)",
    role: "Web Designer",
    time: "May 2026 - June 2026",
    desc: "",
  },
  {
    club: "Women in Computer Science and Engineering (WiCSE)",
    role: "Marketing Shadow",
    time: "Mar 2026 - May 2026",
    desc: "Shadowed the Marketing Team to learn promotional strategies. Designed E-Board posters on Canva.",
  },
  {
    club: "Data Science at USF",
    role: "Workshop Apprentice",
    time: "Mar 2026 - Apr 2026",
    desc: "Proposed and planned ideas for 2 workshops: Build AI-Analyst Roasts Your Spending Habits and Hands-on Machine Learning with Stock Data.",
  },
];

const WorkCards: React.FC<Work> = ({ work, role, time, desc }) => {
  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center shrink-0 w-6">
        <Image src={icon3} alt="" className="w-6 h-6 shrink-0 App-logo" />
        <div className="w-px flex-1 mb-3 bg-white/40 " />
      </div>

      <div className="flex-1 mb-10">
        {/* small screens: role / company / date stacked.
            sm and up: date moves to the right of the role */}
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] items-baseline gap-x-4">
          <h3 className="text-lg tracking-wide sm:col-start-1 sm:row-start-1">
            {role}
          </h3>
          <p className="font-inter text-[#e8c9a8] mt-0.5 sm:col-start-1 sm:row-start-2">
            {work}
          </p>
          <p className="font-inter text-sm opacity-80 mt-0.5 sm:mt-0 sm:col-start-2 sm:row-start-1">
            {time}
          </p>
        </div>
        {/* list-outside + pl-5: wrapped lines line up with the text, not the bullet;
            max width keeps lines short enough to read comfortably */}
        <ul className="mt-3 space-y-2 pl-5 list-disc list-outside max-w-[90ch] font-inter leading-relaxed text-[#fff9d1]/85">
          {desc.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const ActivitiesCards: React.FC<Activities> = ({ club, role, time, desc }) => {
  return (
    <div className="flex gap-3 ">
      <div className="flex flex-col items-center shrink-0 w-6">
        <Image src={icon3} alt="" className="w-6 h-6 shrink-0 App-logo" />
        <div className="w-px flex-1 mb-3 bg-white/40 " />
      </div>

      <div className="flex-1 mb-8">
        {/* same responsive layout as WorkCards */}
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] items-baseline gap-x-4">
          <h3 className="text-lg tracking-wide sm:col-start-1 sm:row-start-1">
            {role}
          </h3>
          <p className="font-inter text-[#e8c9a8] mt-0.5 sm:col-start-1 sm:row-start-2">
            {club}
          </p>
          <p className="font-inter text-sm opacity-70 mt-0.5 sm:mt-0 sm:col-start-2 sm:row-start-1">
            {time}
          </p>
        </div>
        {desc && (
          <p className="mt-2 max-w-[75ch] font-inter leading-relaxed text-[#fff9d1]/85">
            {desc}
          </p>
        )}
      </div>
    </div>
  );
};
interface Pic {
  src: any;
  alt: string;
  caption?: string;
}

// NEW: placeholders (flower logo) until real pictures are added
const pics: Pic[] = [
  {
    src: ReliaQuestLab,
    alt: "ReliaQuest Lab",
    caption: "Software Engineering Lab - ReliaQuest",
  },
  {
    src: HackJam,
    alt: "HackJam",
    caption: "RealGarden won Best Use of Google Gemini API - HackJam",
  },
  {
    src: SASEWebsitePresentation,
    alt: "Code for Community Project Lead - SASE",
    caption: "Code for Community Project Lead - SASE",
  },
];

const PicArea = ({ pics }: { pics: Pic[] }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
    {pics.map((pic) => (
      <figure key={pic.alt}>
        <Image src={pic.src} alt={pic.alt} className="w-full h-auto rounded-xl" />
        {pic.caption && (
          <figcaption className="mt-2 text-center font-inter text-sm">{pic.caption}</figcaption>
        )}
      </figure>
    ))}
  </div>
);

function About() {
  return (
    <div className="sm:m-10 m-6 fade-up">
      {/* Pic & Main Info */}
      <div className="flex flex-row gap-4 pt-4 justify-center items-center md:items-start fade-up-delay">
        <Image
          src={Pat}
          alt="This is Pat. Feel free to check out my Linkedin for my picture."
          className="w-40 h-40 md:w-80 md:h-80 rounded-2xl object-cover"
        />
        <span className="flex flex-col gap-4 font-inter font-light">
          <p>{info.major}</p>
          <p>{info.curredu}</p>
          <p>{info.pastedu}</p>
        </span>
      </div>

      <section className="max-w-6xl mx-auto sm:px-10">
        <div className="fade-up delay-less">
          <h2 className="section-heading border-b">Work Experience</h2>
          {work.map((work) => (
            <Reveal key={`${work.work}-${work.role}`}>
              <WorkCards
                work={work.work}
                role={work.role}
                time={work.time}
                desc={work.desc}
              />
            </Reveal>
          ))}
        </div>

        <div className="fade-up fade-up-delay">
          <h2 className="section-heading border-b">Leadership Activities</h2>
          {activities.map((activity) => (
            // same club can appear more than once (different roles), so key on both
            <Reveal key={`${activity.club}-${activity.role}`}>
              <ActivitiesCards
                club={activity.club}
                role={activity.role}
                time={activity.time}
                desc={activity.desc}
              />
            </Reveal>
          ))}
        </div>

        <div className="fade-up fade-up-delay">
          <h2 className="section-heading border-b">Gallery</h2>
          <PicArea pics={pics} />
        </div>
      </section>
    </div>
  );
}

export default About;
