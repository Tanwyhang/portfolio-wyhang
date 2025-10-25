import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { QuoteGenerator } from "@/components/custom/QuoteGenerator";
import { getProjects } from "@/lib/projects";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import { PerformanceLineChart } from "@/components/custom/PerformanceLineChart";
import { SkillRadarChart } from "@/components/custom/SkillRadarChart";
import { DisplayCardsDemo } from "@/components/ui/demo";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { DotPattern } from "@/components/ui/dot-pattern";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/ui/shadcn-io/dock";
import { Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";


export default async function Home() {
  const projects = await getProjects();

  const { data: profile, error } = await supabase.from("profile").select("*, github_url").single();

  if (error) {
    console.error("Error fetching profile:", error);
    return <div>Error loading profile.</div>;
  }

  if (!profile) {
    return <div>No profile data found.</div>;
  }

  const response = await fetch("http://localhost:3000/api/ai/profile-summary", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      githubUrl: profile.github_url,
    }),
  });
  const data = await response.json();
  const aiSummary = data.summary;

  return (
    <main className="flex min-h-screen flex-col items-center p-4 md:p-24 relative overflow-y-auto">
      <div className="relative z-10 flex flex-col items-center justify-center text-center mb-12">
        <TypingAnimation className="text-xl mt-4" words={["Wy builds on Web3", "Wy goes beyond", "TLDR; Wy is building dreams"]} loop />
      </div>
      <DotPattern
        className={
          "[mask-image:radial-gradient(1000px_circle_at_center,white,transparent)]"
        }
      />  

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Profile and Bio */}
        <div className="col-span-1 flex flex-col items-center">
          <Card className="flex flex-col rounded-[100px] border-0 bg-[rgb(255,255,255)] dark:bg-[rgb(40,42,52)] p-8 transition-all duration-500 ease-[cubic-bezier(0.42,0,0.58,1)]" style={{ boxShadow: 'rgba(0, 0, 0, 0) 0px -23px 25px 0px inset, rgba(0, 0, 0, 0.15) 0px -36px 30px 0px inset, rgba(0, 0, 0, 0.1) 0px -79px 40px 0px inset, rgba(0, 0, 0, 0.06) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px, rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px, rgba(0, 0, 0, 0.09) 0px 32px 16px' }}>
            <CardHeader className="flex flex-col items-center min-w-fit">
              <Image
                src="/images/portrait-face.png"
                alt="Profile Picture"
                width={180}
                height={180}
                className="rounded-full mb-4"
                style={{ maskImage: 'radial-gradient(circle, white 50%, transparent 70%)' }}
              />
              <CardTitle>{profile.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <TypingAnimation className="text-sm text-right" words={[aiSummary]} duration={10} cursorStyle="block"/>
              <p className="text-center text-xs text-gray-500 mt-4 mb-16">(Analysed via AI)</p>
            </CardContent>
          </Card>

              <div className="relative mt-8">
                  <Dock>
                    <DockItem>
                      <DockLabel>GitHub</DockLabel>
                      <DockIcon>
                            <Link
                              href={profile.github_url}
                              aria-label="GitHub"
                              target="_blank"
                              rel="noopener noreferrer"
                              className={cn(
                                buttonVariants({ variant: "ghost", size: "icon" }),
                                "size-12 rounded-full"
                              )}
                            >
                              <Github className="size-6" />
                            </Link>
                      </DockIcon>
                    </DockItem>
                    <DockItem>
                      <DockLabel>LinkedIn</DockLabel>
                      <DockIcon>
                            <Link
                              href="https://www.linkedin.com/in/wy-hang-tan-ba9857336/"
                              aria-label="LinkedIn"
                              target="_blank"
                              rel="noopener noreferrer"
                              className={cn(
                                buttonVariants({ variant: "ghost", size: "icon" }),
                                "size-12 rounded-full"
                              )}
                            >
                              <Linkedin className="size-6" />
                            </Link>
                      </DockIcon>
                    </DockItem>
                  </Dock>
              </div>
        </div>

        
        {/* Right Column: Charts */}

        <div className="col-span-1 md:col-span-2 flex flex-col gap-8">
          <PerformanceLineChart />
          <SkillRadarChart />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mt-8">
        <h2 className="text-2xl font-bold mb-4">Projects</h2>

        <DisplayCardsDemo />

        <QuoteGenerator />
      </div>
    </main>
  );
}
