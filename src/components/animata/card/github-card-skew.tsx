"use client";

import { useCallback, useRef } from "react";

import { useMousePosition } from "@/hooks/use-mouse-position";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Github } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProjectType {
  id: string;
  title: string;
  description: string;
  github_url?: string;
  image_url?: string;
  technologies?: string[];
}

function calculateCardRotation({
  currentX,
  currentY,
  centerX,
  centerY,
  maxRotationX,
  maxRotationY,
}: {
  currentX: number;
  currentY: number;
  centerX: number;
  centerY: number;
  maxRotationX: number;
  maxRotationY: number;
}) {
  // Calculate the distance from the center
  const deltaX = currentX - centerX;
  const deltaY = currentY - centerY;

  // Calculate the maximum distance (assuming a rectangular area)
  const maxDistance = Math.sqrt(Math.pow(centerX, 2) + Math.pow(centerY, 2));
  // Calculate the actual distance
  const distance = Math.sqrt(Math.pow(deltaX, 2) + Math.pow(deltaY, 2));
  // Calculate the rotation factor (0 to 1)
  const rotationFactor = distance / maxDistance;

  // Calculate rotations (inverted for natural tilt effect)
  const rotationY = ((-deltaX / centerX) * maxRotationY * rotationFactor).toFixed(2);
  const rotationX = ((deltaY / centerY) * maxRotationX * rotationFactor).toFixed(2);
  return { rotationX, rotationY };
}

export default function GithubCardSkew({ project, className }: { project: ProjectType; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null!);
  const resetRef = useRef<NodeJS.Timeout | null>(null);

  const update = useCallback(({ x, y }: { x: number; y: number }) => {
    if (!containerRef.current) {
      return;
    }

    const { width, height } = containerRef.current.getBoundingClientRect();
    const { rotationX, rotationY } = calculateCardRotation({
      centerX: width / 2,
      centerY: height / 2,
      currentX: x,
      currentY: y,
      maxRotationX: 4,
      maxRotationY: 6,
    });
    containerRef.current.style.setProperty("--x", `${rotationX}deg`);
    containerRef.current.style.setProperty("--y", `${rotationY}deg`);
  }, []);

  useMousePosition(containerRef, update);

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex max-w-80 transform-gpu flex-col gap-4 rounded-3xl border border-border bg-white p-4 px-0 pt-0 text-zinc-800 shadow-lg transition-transform ease-linear will-change-transform",
        className,
      )}
      style={{
        transform: "perspective(450px) rotateX(var(--x)) rotateY(var(--y))",
        transitionDuration: "50ms",
      }}
      onMouseEnter={() => {
        resetRef.current = setTimeout(() => {
          if (!containerRef.current) {
            return;
          }

          // Reset the transition duration to 0 so that the mouse movement is smooth
          containerRef.current.style.transitionDuration = "0ms";
        }, 300);
      }}
      onMouseLeave={() => {
        if (resetRef.current) {
          clearTimeout(resetRef.current);
        }
        if (!containerRef.current) {
          return;
        }

        containerRef.current.style.transitionDuration = "50ms";
        containerRef.current.style.setProperty("--x", "0deg");
        containerRef.current.style.setProperty("--y", "0deg");
      }}
    >
      {project.image_url && (
        <Image
          src={project.image_url}
          alt={project.title}
          width={300} // Adjust width as needed
          height={200} // Adjust height as needed
          className="rounded-t-lg object-cover w-full h-40"
        />
      )}

        <div className="p-8 pb-0">
      <h1 className="font-mono text-2xl tracking-tight">{project.title}</h1>

      <div className="flex flex-col grow">
        <p className="text-sm text-zinc-400">{project.description}</p>

        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {project.technologies.map((tech: string) => (
              <Badge key={tech} variant="secondary">{tech}</Badge>
            ))}
          </div>
        )}
      </div>

      {project.github_url && (
        <div className="absolute bottom-4 right-0 h-12 flex items-center justify-end p-4">
          <Link
            href={project.github_url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "icon" }),
            )}
          >
            <Github className="h-4 w-4" />
          </Link>
        </div>
      )}        </div>
      
    </div>
  );
}
