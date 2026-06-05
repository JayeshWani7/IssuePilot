import { NextRequest, NextResponse } from "next/server";
import { verifySignature } from "@/lib/webhook";
import { analyzeIssue } from "@/lib/gemini";
import { formatComment } from "@/lib/formatter";
import { postIssueComment } from "@/lib/github";

export async function POST(req: NextRequest) {
  const secret = process.env.GITHUB_WEBHOOK_SECRET;
  if (!secret) {
    console.error("GITHUB_WEBHOOK_SECRET environment variable is missing.");
    return NextResponse.json(
      { error: "Webhook secret is not configured on the server." },
      { status: 500 }
    );
  }

  // 1. Get raw body string for cryptographic signature verification
  const signature = req.headers.get("x-hub-signature-256");
  const event = req.headers.get("x-github-event");
  const rawBody = await req.text();

  // 2. Verify webhook authenticity
  if (!verifySignature(rawBody, signature, secret)) {
    console.warn("Unauthorized webhook request: Signature verification failed.");
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  // 3. Handle GitHub Ping event (sent when setting up or testing the webhook)
  if (event === "ping") {
    console.log("GitHub ping event received.");
    return NextResponse.json({ message: "Ping received successfully." });
  }

  // 4. Process ONLY the 'issues' event
  if (event !== "issues") {
    console.log(`Webhook event ignored: ${event}`);
    return NextResponse.json({ message: `Ignored event type: ${event}` });
  }

  try {
    const payload = JSON.parse(rawBody);

    // 5. Handle ONLY issues.opened
    if (payload.action !== "opened") {
      console.log(`Webhook issues action ignored: ${payload.action}`);
      return NextResponse.json({ message: `Ignored action: ${payload.action}` });
    }

    const issue = payload.issue;
    const repository = payload.repository;
    const installation = payload.installation;

    if (!issue || !repository || !installation) {
      console.warn("Invalid webhook payload structure.");
      return NextResponse.json(
        { error: "Invalid payload format: missing issue, repository, or installation data." },
        { status: 400 }
      );
    }

    const title = issue.title;
    const body = issue.body || "";
    const issueNumber = issue.number;
    const repoName = repository.name;
    const owner = repository.owner.login;
    const installationId = installation.id;

    console.log(`Processing issue #${issueNumber} opened in ${owner}/${repoName}...`);

    // 6. Generate AI learning analysis
    const analysis = await analyzeIssue(title, body);
    console.log("Successfully generated learning analysis via Gemini.");

    // 7. Format markdown comment
    const commentMarkdown = formatComment(analysis);

    // 8. Post comment to GitHub issue
    await postIssueComment(installationId, owner, repoName, issueNumber, commentMarkdown);
    console.log(`Successfully posted mentor comment to issue #${issueNumber}.`);

    return NextResponse.json({
      success: true,
      message: `Successfully analyzed and commented on issue #${issueNumber}`,
      analysis,
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("Error handling GitHub webhook issues.opened event:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: errorMessage },
      { status: 500 }
    );
  }
}
