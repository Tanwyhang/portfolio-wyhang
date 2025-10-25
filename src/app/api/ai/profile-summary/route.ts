import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { githubUrl } = await request.json();

  if (!githubUrl) {
    return NextResponse.json(
      { message: "Missing GitHub URL" },
      { status: 400 }
    );
  }

  try {
    const usernameMatch = githubUrl.match(/github\.com\/([a-zA-Z0-9-]+)/);
    if (!usernameMatch || !usernameMatch[1]) {
      return NextResponse.json(
        { message: "Invalid GitHub URL" },
        { status: 400 }
      );
    }
    const githubUsername = usernameMatch[1];

    const githubApiHeaders: HeadersInit = {
      "User-Agent": "Next.js Portfolio App",
    };

    if (process.env.GITHUB_PAT) {
      githubApiHeaders["Authorization"] = `token ${process.env.GITHUB_PAT}`;
    }

    // Fetch user data
    const userResponse = await fetch(`https://api.github.com/users/${githubUsername}`, {
      headers: githubApiHeaders,
    });
    if (!userResponse.ok) {
      console.error(`Failed to fetch GitHub user data: ${userResponse.status} ${userResponse.statusText}`);
      return NextResponse.json(
        { message: "Failed to fetch GitHub user data" },
        { status: userResponse.status }
      );
    }
    const userData = await userResponse.json();

    // Fetch repositories
    const reposResponse = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=10`, {
      headers: githubApiHeaders,
    });
    if (!reposResponse.ok) {
      console.error(`Failed to fetch GitHub repositories: ${reposResponse.status} ${reposResponse.statusText}`);
      return NextResponse.json(
        { message: "Failed to fetch GitHub repositories" },
        { status: reposResponse.status }
      );
    }
    const reposData = await reposResponse.json();

    const githubProfileData = {
      username: userData.login,
      name: userData.name,
      bio: userData.bio,
      followers: userData.followers,
      following: userData.following,
      public_repos: userData.public_repos,
      top_repos: reposData.map((repo: any) => ({
        name: repo.name,
        description: repo.description,
        language: repo.language,
        stargazers_count: repo.stargazers_count,
        forks_count: repo.forks_count,
      })),
    };

    const prompt = `Summarize the provided GitHub profile data into a single concise (1 sentence) yet mindblowing plaintext sentence highlighting the user's main skills, technical experience, (eg. Tanwyhang is a full-stack developer skilled in React, Node.js, TypeScript, Supabase, and blockchain technologies.), with no formatting or markdown, emphasise web3, data and Ai skills: \n\n${JSON.stringify(githubProfileData, null, 2)}`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPEN_ROUTER_API_KEY}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful assistant that summarizes a user's GitHub profile.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    });

    const data = await response.json();
    const aiSummary = data.choices[0].message.content;

    return NextResponse.json({ summary: aiSummary });
  } catch (error) {
    console.error("Error summarizing profile:", error);
    return NextResponse.json(
      { message: "Error summarizing profile" },
      { status: 500 }
    );
  }
}
