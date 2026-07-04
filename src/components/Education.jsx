import { FaGraduationCap } from "react-icons/fa";

function Education() {
  const educationData = [
    {
      title: "BSc in Computer Science and Engineering",
      institution: "Daffodil International University",
      details: "2022 — 2026 · CGPA: 3.54",
      credential: "/bsc-credential.pdf",
    },
    {
      title: "Higher Secondary Certificate (HSC)",
      institution: "Govt Bangla College",
      details: "Science · Passing Year: 2020 · GPA: 5.00",
      credential: "/hsc-credential.pdf",
    },
    {
      title: "Secondary School Certificate (SSC)",
      institution: "Nishat Jute Mills Adarsha Bidyalay",
      details: "Science · Passing Year: 2017 · GPA: 4.91",
      credential: "/ssc-credential.pdf",
    },
  ];

  return (
    <section id="education" className="py-16 md:py-24">
      {/* Heading */}
      <div className="text-center">
        <p className="font-semibold tracking-wide text-primary">EDUCATION</p>

        <h2 className="mt-2 text-3xl font-bold md:text-4xl">
          My Academic Journey
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base-content/70">
          My academic background and educational credentials.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative mx-auto mt-12 max-w-4xl border-l-2 border-primary/30 pl-8 md:pl-12">
        {educationData.map((item) => (
          <div key={item.title} className="relative mb-8 last:mb-0">
            {/* Timeline icon */}
            <div className="absolute -left-[3.15rem] top-7 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-content md:-left-[4.15rem]">
              <FaGraduationCap />
            </div>

            {/* Education card */}
            <div className="card border border-base-300 bg-base-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="card-body gap-3">
                <h3 className="text-xl font-bold md:text-2xl">
                  {item.title}
                </h3>

                <p className="font-medium text-primary">
                  {item.institution}
                </p>

                <p className="text-base-content/70">{item.details}</p>

                <div className="card-actions mt-2">
                  <a
                    href={item.credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm rounded-full"
                  >
                    View Credential
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;