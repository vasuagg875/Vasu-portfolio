import { Link } from "react-router-dom";

function Work() {
  const professionalExperience = [
    {
      number: "01",
      title: "TAB Engagement Solutions LLP",
      subtitle: "Gurugram",
      role: "Intern",
      date: "Nov 2026 – Present",
      slug: "tab-engagement-solutions",
    },
    {
      number: "02",
      title: "Office of Student Affairs",
      subtitle: "Chitkara University",
      role: "Event Management Trainee",
      date: "Aug 2026 – Nov 2026",
      slug: "office-of-student-affairs",
    },
    {
      number: "03",
      title: "Agyaat Films",
      subtitle: "Media Agency",
      role: "Creative Coordinator",
      date: "Jun 2026 – Sep 2026",
      slug: "agyaat-films",
    },
    {
      number: "04",
      title: "Agyaat Aadarsh",
      subtitle: "Poet, Storyteller & Filmmaker",
      role: "Artist Manager",
      date: "Feb 2026 – Sep 2026",
      slug: "agyaat-aadarsh",
    },
  ];
  
  const leadershipExperience = [
    {
      number: "01",
      title: "Lit Fair 2.0",
      subtitle: "Literature Festival",
      role: "Fest Head",
      date: "Jun 2026 – Jul 2026",
      slug: "lit-fair-2",
    },
    {
      number: "02",
      title: "Eventure",
      subtitle: "Event Management Society",
      role: "Club Head",
      date: "Apr 2026 – Nov 2026",
      slug: "eventure",
    },
    {
      number: "03",
      title: "Chitutsav",
      subtitle: "Association of Indian Universities North Zone Youth Festival",
      role: "Media Lead",
      date: "Jan 2026",
      slug: "aiu-north-zone-youth-festival",
    },
    {
      number: "04",
      title: "Rangrezz '25",
      subtitle: "National Theatre Festival",
      role: "Media Coordinator",
      date: "Oct 2025 – Nov 2025",
      slug: "rangrezz-25",
    },
    {
      number: "05",
      title: "C2S2 Literayllis",
      subtitle: "Literary Club",
      role: "Club Coordinator",
      date: "Sep 2024 – Nov 2026",
      slug: "c2s2-literayllis",
    },
  ];

  return (
    <section
      id="work"
      className="bg-[#F7F3EA] py-10 sm:py-12 lg:py-14"
    >
      {/* Heading */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="text-5xl font-semibold leading-[0.9] tracking-[-0.065em] sm:text-6xl lg:text-[5.5rem]">
            Things I've
            <br />
            <span className="text-[#4D5440]">
              brought to life.
            </span>
          </h2>

          <p className="max-w-xs text-sm leading-6 text-[#332E2A]/50">
            A selection of events, productions and creative experiences.
          </p>
        </div>
      </div>

      {/* Professional Experience */}
<div className="mx-auto mt-12 max-w-[1400px] px-5 sm:px-8 lg:px-12">
  <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#4D5440]">
    Professional Experience
  </h3>
</div>

<div className="grid grid-cols-1 border-l border-t border-[#332E2A]/15 sm:grid-cols-2 lg:grid-cols-4">
  {professionalExperience.map((project) => (
    <div
      key={project.number}
      className="group relative flex min-h-[165px] flex-col justify-between border-b border-r border-[#332E2A]/15 p-5 transition-colors duration-300 hover:bg-[#4D5440] hover:text-[#F7F3EA] sm:p-5"
    >
      <div className="flex items-start justify-between">
        <span className="text-[9px] font-medium uppercase tracking-[0.16em] opacity-40">
          {project.number}
        </span>

        {project.slug && (
          <Link
            to={`/work/${project.slug}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#332E2A]/20 text-sm transition-all duration-300 group-hover:border-[#F7F3EA]/30 group-hover:bg-[#E8D59E] group-hover:text-[#332E2A] group-hover:rotate-45"
            aria-label={`View ${project.title}`}
          >
            ↗
          </Link>
        )}
      </div>

      <div>
        <h3 className="text-xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-[1.5rem]">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mt-1 text-sm opacity-45">{project.subtitle}</p>
        )}
        <p className="mt-4 text-[8px] font-medium uppercase tracking-[0.15em] opacity-45">
          {project.role}
        </p>
      </div>
    </div>
  ))}
</div>

{/* Leadership & Volunteering */}
<div className="mx-auto mt-12 max-w-[1400px] px-5 sm:px-8 lg:px-12">
  <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#4D5440]">
    Leadership & Volunteering
  </h3>
</div>

<div className="grid grid-cols-1 border-l border-t border-[#332E2A]/15 sm:grid-cols-2 lg:grid-cols-5">
  {leadershipExperience.map((project) => (
    <div
      key={project.number}
      className="group relative flex min-h-[165px] flex-col justify-between border-b border-r border-[#332E2A]/15 p-5 transition-colors duration-300 hover:bg-[#4D5440] hover:text-[#F7F3EA] sm:p-5"
    >
      <div className="flex items-start justify-between">
        <span className="text-[9px] font-medium uppercase tracking-[0.16em] opacity-40">
          {project.number}
        </span>

        {project.slug && (
          <Link
            to={`/work/${project.slug}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#332E2A]/20 text-sm transition-all duration-300 group-hover:border-[#F7F3EA]/30 group-hover:bg-[#E8D59E] group-hover:text-[#332E2A] group-hover:rotate-45"
            aria-label={`View ${project.title}`}
          >
            ↗
          </Link>
        )}
      </div>

      <div>
        <h3 className="text-xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-[1.5rem]">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mt-1 text-sm opacity-45">{project.subtitle}</p>
        )}
        <p className="mt-4 text-[8px] font-medium uppercase tracking-[0.15em] opacity-45">
          {project.role}
        </p>
      </div>
    </div>
  ))}
</div>

      
    </section>
  );
}

export default Work;
