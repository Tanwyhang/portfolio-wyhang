import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { QuoteGenerator } from "@/components/custom/QuoteGenerator";
import { getProjects } from "@/lib/projects";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import { PerformanceLineChart } from "@/components/custom/PerformanceLineChart";
import { SkillRadarChart } from "@/components/custom/SkillRadarChart";

export default async function Home() {
  const projects = await getProjects();

  const { data: profile, error } = await supabase.from("profile").select("*").single();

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
    body: JSON.stringify(profile),
  });
  const data = await response.json();
  const aiSummary = data.summary;

  return (
    <main className="flex min-h-screen flex-col items-center p-24 relative overflow-y-auto">
      {/* Background Videos */}
      <video
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-10"
      >
        <source src="/images/blackhole.webm" type="video/webm" />
      </video>
      <video
        autoPlay
        loop
        muted
        className="absolute bottom-0 right-0 w-1/2 h-1/2 object-cover z-0 opacity-10"
      >
        <source src="/images/encryption.webm" type="video/webm" />
      </video>

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-3 gap-8">
        {/* Left Column: Profile and Bio */}
        <div className="col-span-1 flex flex-col items-center">
          <Card className="w-full mb-4">
            <CardHeader className="flex flex-col items-center">
              <Image
                src="/images/portrait-face.png"
                alt="Profile Picture"
                width={100}
                height={100}
                className="rounded-full mb-4"
              />
              <CardTitle>{profile.name}</CardTitle>
              <CardDescription>{profile.title}</CardDescription>
            </CardHeader>
          </Card>
          <p className="text-center text-lg mb-8">{profile.bio}</p>
          <p className="text-xs text-gray-500 mb-8">(Analysed via AI)</p>
          <p className="text-center text-lg mb-8">{aiSummary}</p>
        </div>

        {/* Right Column: Charts */}
        <div className="col-span-2 flex flex-col gap-8">
          <PerformanceLineChart />
          <SkillRadarChart />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mt-8">
        <h2 className="text-2xl font-bold mb-4">Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project: any) => (
            <Card key={project.id}>
              <CardHeader>
                <CardTitle>{project.name}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  View Project
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        <QuoteGenerator />
      </div>
    </main>
  );
}