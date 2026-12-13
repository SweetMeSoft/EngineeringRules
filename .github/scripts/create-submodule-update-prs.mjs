import { readFile } from "node:fs/promises";

const apiRoot = "https://api.github.com";
const targetSha = process.env.RULES_COMMIT_SHA;
const runId = process.env.GITHUB_RUN_ID ?? "manual";
const runAttempt = process.env.GITHUB_RUN_ATTEMPT ?? "1";
const consumers = JSON.parse((await readFile("consumers.json", "utf8")).replace(/^\uFEFF/, ""));

if (!/^[0-9a-f]{40}$/i.test(targetSha ?? "")) {
  throw new Error("RULES_COMMIT_SHA must be a full Git commit SHA.");
}

const tokenByOwner = {
  SweetMeSoft: process.env.RULES_SYNC_TOKEN_SWEETMESOFT,
  erickvelasco11: process.env.RULES_SYNC_TOKEN_ERICKVELASCO11,
  TecnocomIngenieria: process.env.RULES_SYNC_TOKEN_TECNOCOMINGENIERIA,
  CTCMaintenance: process.env.RULES_SYNC_TOKEN_CTCMAINTENANCE,
};

async function api(token, path, { method = "GET", body } = {}) {
  const response = await fetch(`${apiRoot}${path}`, {
    method,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; } catch { data = { message: text }; }
  if (!response.ok) {
    const error = new Error(`${method} ${path}: ${response.status} ${data.message ?? response.statusText}`);
    error.status = response.status;
    throw error;
  }
  return data;
}

const shortSha = targetSha.slice(0, 12);
const title = `chore: update shared rules to ${shortSha}`;
const errors = [];
let opened = 0;
let skipped = 0;

for (const { owner, repo } of consumers) {
  const token = tokenByOwner[owner];
  if (!token) {
    const message = `Missing secret for ${owner}; cannot update ${owner}/${repo}.`;
    console.error(message);
    errors.push(message);
    continue;
  }

  try {
    const repository = await api(token, `/repos/${owner}/${repo}`);
    const baseBranch = repository.default_branch;
    const baseRef = await api(token, `/repos/${owner}/${repo}/git/ref/heads/${encodeURIComponent(baseBranch)}`);
    const baseSha = baseRef.object.sha;
    const baseCommit = await api(token, `/repos/${owner}/${repo}/git/commits/${baseSha}`);
    const tree = await api(token, `/repos/${owner}/${repo}/git/trees/${baseCommit.tree.sha}?recursive=1`);
    const link = tree.tree.find((entry) => entry.path === ".sweetmesoft-rules");

    if (!link || link.mode !== "160000" || link.type !== "commit") {
      console.log(`SKIP ${owner}/${repo}: .sweetmesoft-rules is not present on ${baseBranch}.`);
      skipped++;
      continue;
    }
    if (link.sha === targetSha) {
      console.log(`SKIP ${owner}/${repo}: already at ${shortSha}.`);
      skipped++;
      continue;
    }

    const existing = await api(token, `/repos/${owner}/${repo}/pulls?state=open&base=${encodeURIComponent(baseBranch)}&per_page=100`);
    if (existing.some((pull) => pull.title === title)) {
      console.log(`SKIP ${owner}/${repo}: an update PR for ${shortSha} is already open.`);
      skipped++;
      continue;
    }

    const updatedTree = await api(token, `/repos/${owner}/${repo}/git/trees`, {
      method: "POST",
      body: {
        base_tree: baseCommit.tree.sha,
        tree: [{ path: ".sweetmesoft-rules", mode: "160000", type: "commit", sha: targetSha }],
      },
    });
    const updateCommit = await api(token, `/repos/${owner}/${repo}/git/commits`, {
      method: "POST",
      body: {
        message: `chore: update SweetMeSoft shared rules to ${shortSha}`,
        tree: updatedTree.sha,
        parents: [baseSha],
      },
    });
    const branch = `rules-sync-${shortSha}-${runId}-${runAttempt}`;
    await api(token, `/repos/${owner}/${repo}/git/refs`, {
      method: "POST",
      body: { ref: `refs/heads/${branch}`, sha: updateCommit.sha },
    });
    const pull = await api(token, `/repos/${owner}/${repo}/pulls`, {
      method: "POST",
      body: {
        title,
        head: branch,
        base: baseBranch,
        body: [
          `Updates the .sweetmesoft-rules submodule to ${shortSha} (https://github.com/SweetMeSoft/EngineeringRules/commit/${targetSha}).`,
          "",
          "This PR was opened automatically after a commit was pushed to the shared SweetMeSoft engineering rules repository.",
        ].join("\n"),
      },
    });
    console.log(`PR ${pull.html_url}`);
    opened++;
  } catch (error) {
    const message = `${owner}/${repo}: ${error.message}`;
    console.error(`ERROR ${message}`);
    errors.push(message);
  }
}

console.log(`Finished: ${opened} PR(s) opened; ${skipped} repository/repositories skipped.`);
if (errors.length) {
  throw new Error(`${errors.length} consumer update(s) failed. Review the log above.`);
}


