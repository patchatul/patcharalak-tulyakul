import Image from "next/image";
import Icon1 from "../../public/Icon1.svg";
import Reveal from "../Reveal";
import LittleLemon from "../../public/LittleLemon.png";
import LittleLemonUXUI from "../../public/LittleLemonUXUI.png";
import StockPrediction from "../../public/Stockprediction.png";
import MovieRecommedation from "../../public/Movierecommendation.png";
import StockTrack from "../../public/StockTrack.png";
import GuineapigPhotobooth from "../../public/Guineapigphotobooth.png";
import PhotoToFlower from "../../public/Phototoflower.png";
import EscapeRoom from "../../public/EscapeRoom.png";
import RealGarden from "../../public/RealGarden.png";
import SASEwebsite from "../../public/SASEwebsite.png";
import USFclassmap from "../../public/USFclassmap.png";

interface ProjectList {
  title: string;
  link: string;
  img: typeof LittleLemon;
  alt: string;
  desc: string;
  tech: string[];
}

const projects: ProjectList[] = [
  {title: "USF Class Registration Map",
    link: "https://class-registration-map.vercel.app/",
    img: USFclassmap,
    alt: "USF Class Registration Map Website",
    desc: "Developed a responsive web app that visualizes USF class registration schedule on a map",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Vite", "Node.js", "OpenStreetMap API", "jsPDF"],

  },
  {
    title: "SASE Website",
    link: "https://sase-website.vercel.app/",
    img: SASEwebsite,
    alt: "SASE Website",
    desc: "Led 4 students to build a website for the Society of Asian Scientists and Engineers (SASE).",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Figma",
      "Supabase",
      "PostgreSQL",
    ],
  },
  {
    title: "RealGarden",
    link: "https://real-garden.vercel.app/",
    img: RealGarden,
    alt: "RealGarden Website",
    desc: "Developed a Florida garden simulation website and won the Best Use of Google Gemini API at HackJam.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "Supabase",
      "PostgreSQL",
      "Prisma",
      "Google Gemini API",
    ],
  },
  {
    title: "Stock Tracking",
    link: "https://stocktrack-web.onrender.com/",
    img: StockTrack,
    alt: "Stock Portfolio Tracking and Analysis Website",
    desc: "Built a full-stack stock portfolio tracking and analysis website with user authentication, stock data visualization, and portfolio management features.",
    tech: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "Figma", "Python", "FastAPI", "Supabase", "PostgreSQL"],
  },
  {
    title: "Guinea Pig Photo Booth",
    link: "https://guineapig-photobooth.vercel.app/",
    img: GuineapigPhotobooth,
    alt: "Guinea Pig Photo Booth Website",
    desc: "Developed a photobooth web app that captures real-time photos and decorates with stickers in guinea pigs theme.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "IndexDB", "IbisPaint X"],
  },

  {
    title: "Photo to Flower",
    link: "https://photo-to-flower.vercel.app/",
    img: PhotoToFlower,
    alt: "Photo to Flower Website",
    desc: "Created a web app that converts photos to flowers using Sharp and HTML5 Canvas API.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Sharp",
      "HTML5 Canvas API",
    ],
  },
  {
    title: "3D Escape Room",
    link: "https://github.com/patchatul/escaperoom_hackusf",
    img: EscapeRoom,
    alt: "3D Escape Room Website",
    desc: "Developed an AI-powered interactive 3D escape room game in HACKUSF using Three.js with Python debugging challenges.",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Three.js", "Vite"],
  },
  {
    title: "Movie Recommendation",
    link: "https://github.com/patchatul/movie-recommendation",
    img: MovieRecommedation,
    alt: "Movie Recommendation Project",
    desc: "Built a movie recommendation system using jupyter, python, and pandas with MoviesLens 25M Dataset",
    tech: ["Python", "Jupyter Notebook", "Pandas"],
  },
  {
    title: "LSTM Stock Prediction",
    link: "https://github.com/patchatul/stock_prediction",
    img: StockPrediction,
    alt: "LSTM Stock Prediction Visualization",
    desc: "Built an LSTM-based neural network to predict and visualize stock prices using yfinance, NumPy, Pandas, Scikit-learn, and Matplotlib.",
    tech: ["Python", "NumPy", "Pandas", "Scikit-learn", "Matplotlib"],
  },
  {
    title: "Little Lemon Website",
    link: "https://github.com/patchatul/Little-Lemon-Project-Capstone",
    img: LittleLemon,
    alt: "Little Lemon Website Landing Page",
    desc: "Designed and built responsive website from Meta Front-End Developer certificate capstone project using HTML, CSS, Bootstrap, JavaScript, and React.",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "React.js"],
  },
  {
    title: "Little Lemon UX/UI kits",
    link: "https://www.figma.com/design/V0yhbk67UNEogTv7SxHDW8/Little-Lemon-s-UX-UI-project?node-id=307-82&t=jb2Mov4ttnfZCJvk-1",
    img: LittleLemonUXUI,
    alt: "Little Lemon Website UX/UI package",
    desc: "Conducted UX/UI research and design in Figma, including user persona, problem definition, journey map, mobile low-fidelity wireframe, and high-fidelity prototype ",
    tech: ["Figma"],
  },
];

/** "figma.com/design/V0yh..." style address for the frame's URL bar. */
function displayUrl(link: string) {
  try {
    const u = new URL(link);
    return (u.hostname.replace(/^www\./, "") + u.pathname).replace(/\/$/, "");
  } catch {
    return link;
  }
}

/**
 * Fake browser window around a project screenshot. Every frame has the same
 * size; the whole screenshot is shown inside it (object-contain), so pictures
 * of different sizes still look consistent.
 */
const BrowserFrame = ({
  img,
  alt,
  link,
}: Pick<ProjectList, "img" | "alt" | "link">) => (
  <span className="block w-full my-2 overflow-hidden rounded-xl border border-[#fff9d1]/20 bg-[#fff9d1]/5 shadow-lg transition-transform hover:scale-[1.02]">
    {/* title bar: flower logo (in place of window dots) + address */}
    <span className="flex items-center gap-1 p-3 border-b border-[#fff9d1]/15 bg-[#fff9d1]/10">
      <Image
        src={Icon1}
        alt=""
        aria-hidden="true"
        className="App-logo h-8 w-8 shrink-0"
      />
      <span className="flex-1 min-w-0 truncate rounded-md bg-[#011338]/70 px-3 py-1 text-left font-inter text-sm font-light text-[#fff9d1]/70">
        {displayUrl(link)}
      </span>
    </span>
    {/* page area */}
    <span className="relative block aspect-video bg-[#010c24]">
      <Image
        src={img}
        alt={alt}
        className="absolute inset-0 w-full h-full object-contain"
      />
    </span>
  </span>
);

const ProjectCards: React.FC<ProjectList> = ({
  title,
  link,
  img,
  alt,
  desc,
  tech,
}) => {
  return (
    <div>
      <p className="text-xl text-center">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full"
        >
          {title}
          <BrowserFrame img={img} alt={alt} link={link} />
        </a>
      </p>
      <p className="font-inter font-light">{desc}</p>
      <div className="flex flex-wrap justify-center gap-2 mt-2">
        {tech.map((t) => (
          <span key={t} className="bg-[#714E3A] text-xs font-inter p-1 rounded">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};
const Projects: React.FC = () => {
  return (
    <section className="p-5 m-5">
      <h2 className="text-center text-3xl pb-5 m-5 border-b">Projects</h2>
      {/* grid-cols-1 (minmax(0,1fr)) keeps cards within the screen on mobile;
          without it the column grows to fit the long URLs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((proj) => (
          <Reveal key={proj.title}>
            <ProjectCards {...proj} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};
export default Projects;
