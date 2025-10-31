import { refreshGitHubData } from "@/lib/github";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProjects } from "@/lib/projects";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import { PerformanceAreaChart } from "@/components/custom/PerformanceAreaChart";
import { LanguageRadarChart } from "@/components/custom/LanguageRadarChart";
import { DisplayCardsDemo } from "@/components/ui/demo";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { DotPattern } from "@/components/ui/dot-pattern";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/ui/shadcn-io/dock";
import { Github, Linkedin } from "lucide-react";
import React from 'react';
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { RefetchButton } from "@/components/custom/RefetchButton";
import { CommitHeatMap } from "@/components/custom/CommitHeatMap";
import GithubCardSkew from "@/components/animata/card/github-card-skew";



async function fetchCombinedData() {
  const { data: commits, error: commitsError } = await supabase.from('commits').select('*');
  const { data: languages, error: languagesError } = await supabase.from('languages').select('*');

  if (commitsError || languagesError) {
    console.error('Error fetching from Supabase:', commitsError || languagesError);
  }

  if (commits && commits.length > 0 && languages && languages.length > 0) {
    const combinedData = [...commits, languages.reduce((acc, lang) => ({ ...acc, [lang.language]: lang.bytes }), {})];
    return combinedData;
  }

  return await refreshGitHubData();
}

function extractPerformanceData(fullData: any[]) {
  const commitData = fullData.slice(0, -1); // Assuming commit data is all but the last element

  const commitsByMonth = commitData.reduce((acc: any, item: any) => {
    const date = new Date(item.date);
    const year = date.getFullYear();
    const month = date.toLocaleString('default', { month: 'long' });
    const key = `${year}-${month}`;
    if (!acc[key]) {
      acc[key] = 0;
    }
    acc[key]++;
    return acc;
  }, {});

  const currentYear = new Date().getFullYear();
  const lastYear = currentYear - 1;

  const currentYearData = Object.keys(commitsByMonth)
    .filter(key => key.startsWith(currentYear.toString()))
    .map(key => ({ month: key.split('-')[1], commits: commitsByMonth[key] }));

  const lastYearData = Object.keys(commitsByMonth)
    .filter(key => key.startsWith(lastYear.toString()))
    .map(key => ({ month: key.split('-')[1], commits: commitsByMonth[key] }));

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return {
    performanceChartData: months.map(month => ({
      month,
      [currentYear]: currentYearData.find(d => d.month === month)?.commits || 0,
      [lastYear]: lastYearData.find(d => d.month === month)?.commits || 0,
    })),
    rawCommitData: commitData,
  };
}


function extractLanguageData(fullData: any[]) {
  const languageObject = fullData[fullData.length - 1]; // Assuming language data is the last element
  const totalValue = (Object.values(languageObject) as number[]).reduce((acc: number, value: number) => acc + value, 0);
  const filteredData = Object.keys(languageObject)
    .map((key, index) => ({
      language: key,
      percentage: (languageObject[key] / totalValue) * 100,
    }))
    .filter(item => item.percentage >= 0);

  const maxPercentage = Math.max(...filteredData.map(item => item.percentage));

  return filteredData.map(item => ({
    ...item,
    index: (item.percentage / maxPercentage) * 100 + (50 - item.percentage**2/maxPercentage),
  }));
}

export default async function Home() {
  const combinedData = await fetchCombinedData();
  const { performanceChartData, rawCommitData } = extractPerformanceData(combinedData);
  const languageData = extractLanguageData(combinedData);

  const { data: profile, error } = await supabase.from("profile").select("*, github_url").single();

  if (error) {
    console.error("Error fetching profile:", error);
    return <div>Error loading profile.</div>;
  }

  if (!profile) {
    return <div>No profile data found.</div>;
  }

  const response = await fetch(process.env.NEXT_PUBLIC_APP_URL + "/api/ai/profile-summary", {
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

  const projects = await getProjects();

  return (
    <main className="flex min-h-screen flex-col items-center p-4 md:p-24 relative">
      <div className="relative z-10 flex flex-col items-center justify-center text-center mb-12">
        <TypingAnimation className="text-xl mt-4" words={["Wy builds on Web3", "Wy goes beyond", "TLDR; Wy is building dreams"]} loop />
      </div>
      <DotPattern
        className={
          "[mask-image:radial-gradient(1000px_circle_at_center,white,transparent)]"
        }
      />  

      <div className="relative z-10 w-full flex flex-col md:flex-row gap-8">
        {/* Left Column: Profile and Bio */}
        <div className="w-full md:w-1/3 flex flex-col items-center">
          <Card className="relative flex flex-col rounded-[100px] border-0 bg-[rgb(255,255,255)] dark:bg-[rgb(40,42,52)] p-8 m-6 transition-all duration-500 ease-[cubic-bezier(0.42,0,0.58,1)]" style={{ boxShadow: 'rgba(0, 0, 0, 0) 0px -23px 25px 0px inset, rgba(0, 0, 0, 0.15) 0px -36px 30px 0px inset, rgba(0, 0, 0, 0.1) 0px -79px 40px 0px inset, rgba(0, 0, 0, 0.06) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px, rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px, rgba(0, 0, 0, 0.09) 0px 32px 16px' }}>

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
              <TypingAnimation className="text-sm text-justify" words={[aiSummary]} duration={10} cursorStyle="block"/>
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

        <div className="w-full md:w-2/3 flex flex-col gap-8 h-full">
          <Card> {/* This card contains CommitHeatMap */}
            <CardHeader>
              <CardTitle>Commit Heatmap</CardTitle>
            </CardHeader>
            <CardContent>
              <CommitHeatMap commitData={rawCommitData} />
            </CardContent>
          </Card>
          
          <PerformanceAreaChart 
              data={performanceChartData} 
              title="Commit Performance"
              description="Comparing the number of commits between the current year and last year."
          />
          
          <LanguageRadarChart data={languageData}/>
          
        </div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mt-8">
        <h2 className="text-2xl font-bold mb-4">Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <GithubCardSkew key={project.id} project={project} />
          ))}
        </div>

        <div className="flex justify-center w-full mt-16">
          <RefetchButton />
        </div>
      </div>
    </main>
  );
}

