import React from "react";
import classses from "./Skillbox.module.css";
import { styled } from "@stitches/react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

const StyledProgress = styled(ProgressPrimitive.Root, {
  position: "relative",
  overflow: "hidden",
  background: "white",
  borderRadius: "99999px",
  height: 10,
});

const StyledIndicator = styled(ProgressPrimitive.Indicator, {
  backgroundColor: "#3360FF",
  height: "100%",
  transition: "width 660ms cubic-bezier(0.65, 0, 0.35, 1)",
});

// Exports
export const Progress = StyledProgress;
export const ProgressIndicator = StyledIndicator;

// Edit this list to change the skills shown, their order and their levels.
const SKILLS = [
  { name: "React", level: 90 },
  { name: "Next.js", level: 90 },
  { name: "Node.js", level: 95 },
  { name: "Nest.js", level: 95 },
  { name: "Express.js", level: 95 },
  { name: "Fastify", level: 95 },
  { name: "MySQL", level: 95 },
  { name: "PostgreSQL", level: 95 },
  { name: "MongoDB", level: 90 },
  { name: "Typescript", level: 95 },
  { name: "Prisma", level: 95 },
  { name: "GraphQL", level: 70 },
  { name: "Tailwind CSS", level: 95 },
  { name: "AWS", level: 90 },
  { name: "Azure", level: 90 },
];

function Skillbox() {
  // Bars start small and animate to their level shortly after mount.
  const [animated, setAnimated] = React.useState(false);
  React.useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <h1 className={classses.skillboxheader}>Skills</h1>

      <div
        className={`relative pt-1 border grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 ${classses.skillboxx}`}
      >
        {SKILLS.map(({ name, level }) => (
          <div key={name}>
            <span className="text-xs font-semibold inline-block py-1 uppercase rounded-full text-teal-600 bg-teal-200">
              {name}
            </span>
            <Progress value={level}>
              <ProgressIndicator style={{ width: `${animated ? level : 13}%` }} />
            </Progress>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skillbox;
