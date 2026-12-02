import { SkeletonImage } from "@/components/skeleton-image"

import chatgptIcon from "@/assets/icons/AI-Chatgpt.svg"
import awsIcon from "@/assets/icons/aws.svg"
import azureIcon from "@/assets/icons/azure.svg"
import databaseIcon from "@/assets/icons/Database.svg"
import djangoIcon from "@/assets/icons/django.svg"
import dockerIcon from "@/assets/icons/docker.svg"
import githubIcon from "@/assets/icons/GitHub.svg"
import pineconeIcon from "@/assets/icons/pinecone.svg"
import postgresqlIcon from "@/assets/icons/PostgreSQL.svg"
import pythonIcon from "@/assets/icons/python.svg"
import sqlalchemyIcon from "@/assets/icons/sqlalchemy.svg"

const SKILLS_ROWS = [
  [
    "Python",
    "Django",
    "Flask",
    "FastAPI",
    "REST APIs",
    "SQL",
    "PostgreSQL",
    "SQL Server",
    "SQLAlchemy",
    "Alembic",
  ],
  [
    "AWS",
    "GCP",
    "OpenAI APIs",
    "AI/LLMs",
    "API Integrations",
    "Data Migration",
    "Automation",
    "Background Jobs",
  ],
  ["Authentication", "Database Design", "Git", "GitHub", "Docker"],
]

// Same order as the files in src/assets/icons.
const TOOLS = [
  { label: "Python", icon: pythonIcon },
  { label: "Django", icon: djangoIcon },
  { label: "GitHub", icon: githubIcon },
  { label: "PostgreSQL", icon: postgresqlIcon },
  { label: "Docker", icon: dockerIcon },
  { label: "Azure", icon: azureIcon },
  { label: "AWS", icon: awsIcon },
  { label: "ChatGPT", icon: chatgptIcon },
  { label: "Pinecone", icon: pineconeIcon },
  { label: "SQLAlchemy", icon: sqlalchemyIcon },
  { label: "Database", icon: databaseIcon },
]
export function Skills() {
  return (
    <section id="skills" className="mx-auto w-[90%] lg:w-[70%] py-16">
      <h2 className="text-gradient">Skills</h2>
      <div className="mt-6 space-y-3">
        {SKILLS_ROWS.map((row, i) => (
          <div key={i} className="flex flex-wrap gap-3">
            {row.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-skills-pill-bg px-4 py-2 text-sm font-medium text-skills-pill-text transition duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:shadow-md"
              >
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>

      <h2 className="text-gradient mt-14">Tools</h2>
      <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start sm:gap-4 lg:grid lg:grid-cols-[repeat(10,auto)]">
        {TOOLS.map(({ label, icon }) => (
          <div
            key={label}
            title={label}
            className="group flex aspect-square w-[calc((100%-2.25rem)/4)] items-center justify-center sm:size-20 rounded-2xl bg-tool-tile-bg transition duration-200 ease-out hover:-translate-y-1 hover:shadow-lg"
          >
            <SkeletonImage
              src={icon}
              alt={label}
              wrapperClassName="size-2/5 sm:size-10"
              imgClassName="h-full w-full object-contain transition-transform duration-500 ease-in-out group-hover:rotate-[360deg]"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
