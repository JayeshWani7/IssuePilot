import { App } from "octokit";

let appInstance: App | null = null;

export function getGitHubApp(): App {
  if (!appInstance) {
    const appId = process.env.GITHUB_APP_ID;
    const privateKey = process.env.GITHUB_PRIVATE_KEY?.replace(/\\n/g, "\n");
    const secret = process.env.GITHUB_WEBHOOK_SECRET;

    if (!appId || !privateKey) {
      throw new Error(
        "Missing GitHub App configuration. Please ensure GITHUB_APP_ID and GITHUB_PRIVATE_KEY are set."
      );
    }

    appInstance = new App({
      appId,
      privateKey,
      webhooks: {
        secret: secret || "",
      },
    });
  }
  return appInstance;
}

/**
 * Gets an authenticated Octokit instance for the specific repository installation.
 */
export async function getInstallationClient(installationId: number) {
  const app = getGitHubApp();
  return await app.getInstallationOctokit(installationId);
}

/**
 * Posts a formatted comment to a specific issue.
 */
export async function postIssueComment(
  installationId: number,
  owner: string,
  repo: string,
  issueNumber: number,
  body: string
) {
  const octokit = await getInstallationClient(installationId);

  const response = await octokit.request(
    "POST /repos/{owner}/{repo}/issues/{issue_number}/comments",
    {
      owner,
      repo,
      issue_number: issueNumber,
      body,
    }
  );

  return response.data;
}
