import Pat from "../../public/Pat.jpg";
import Image from "next/image";
import Reveal from "../../components/Reveal";
import icon3 from "../../public/Icon3.svg";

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

interface Activities {
  club: string;
  role: string;
  time: string;
  desc: string;
}

const activities: Activities[] = [
  {
    club: "Society of Asian Scientists and Engineers (SASE)",
    role: "Marketing Chair",
    time: "June 2026 - Present",
    desc: "",
  },
  {
    club: "Women in Computer Science and Engineering (WiCSE)",
    role: "Social Media Manager",
    time: "May 2026 - Present",
    desc: "",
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
    club: "Women in Computer Science and Engineering  (WiCSE)",
    role: "Marketing Shadow",
    time: "Mar 2026 - May 2026",
    desc: "",
  },
  {
    club: "Data Science at USF",
    role: "Workshop Apprentice",
    time: "Mar 2026 - Apr 2026",
    desc: "",
  },
];
const ActivitiesCards: React.FC<Activities> = ({ club, role, time, desc }) => {
  return (
    <div className="flex gap-3 ">
      <div className="flex flex-col items-center shrink-0 w-6">
        <Image src={icon3} alt="" className="w-6 h-6 shrink-0 App-logo" />
        <div className="w-px flex-1 mb-3 bg-white/40 " />
      </div>

      <div className="flex-1 mb-6">
        <p className="font-light font-inter">{time}</p>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <p className="">{role}</p>
          <p className="text-right">{club}</p>
        </div>
          <p className="font-light font-inter">{desc}</p>
      </div>
    </div>
  );
};
interface Work {
  work: string;
  role: string;
  time: string;
  desc: string[];
}

const work: Work[] = [
  {
    work: "Boromarajonani College of Nursing, Trang, TH",
    role: "English Tutor",
    time: "Apr 2022 - Sep 2026",
    desc: [
      "Conducted 1-on-1 and small-group online tutoring sessions to international students of diverse age groups.",
      "Prepared 200+ students for college-level English proficiency exams, increasing pass rates from 40% to 80%.",
    ],
  },
  {
    work: "Herzing University, Remote, USA",
    role: "Instructional Design Intern",
    time: "June 2026 - Aug 2026",
    desc: [
      "Collaborate with 4+ instructional designers to create learner-centered online courses on Canvas with DesignPlus.",
      "Troubleshot 40+ Canvas courses with UDOIT, resolving 4000+ accessibility issues from 50% to 100%.",
      "Create Copilot AI agents to generate interactive learning materials and engagement strategies.",
    ],
  },

  {
    work: "Freelance, Tampa FL, USA",
    role: "Frontend Developer & Scrum Master",
    time: "Aug 2025 - Jan 2026",
    desc: [
      "Led a cross-functional team of 7 remote full-time developers (front-end, back-end, full stack, and data engineers) to build a responsive flashcard and mock exam website and mobile application for medical students.",
      "Designed UI/UX components in Figma and developed the front-end using React, Vite, TypeScript, and Tailwind CSS, delivering faster performance and improving usability by 60%.",
      "Implemented Agile/Scrum methodologies to manage sprints across all development stages and multiple time zones using Gitlab, Slack, Google Meet, and Jira, increasing team productivity and delivery velocity by 80%. ",
    ],
  },
];
const WorkCards: React.FC<Work> = ({ work, role, time, desc }) => {
  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center shrink-0 w-6">
        <Image src={icon3} alt="" className="w-6 h-6 shrink-0 App-logo" />
        <div className="w-px flex-1 mb-3 bg-white/40 " />
      </div>

      <div className="flex-1 mb-6">
        <p className="font-light font-inter">{time}</p>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <p className="font-medium">{role}</p>
          <p className="text-right">{work}</p>
        </div>
        <ul>
          {desc.map((item, index) => (
            <li key={index} className="font-light font-inter list-disc list-inside">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

function About() {
  return (
    <div className="sm:m-10 m-2 fade-up">
      {/* Pic & Main Info */}
      <div className="flex flex-row gap-4 justify-center items-center md:items-start fade-up-delay">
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
            <Reveal key={work.work}>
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
            <Reveal key={activity.club}>
              <ActivitiesCards
                club={activity.club}
                role={activity.role}
                time={activity.time}
                desc={activity.desc}
              />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
