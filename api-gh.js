export default async function handler(req, res) {
    const owner = process.env.GH_OWNER, repo = process.env.GH_REPO, token = process.env.GH_TOKEN;
    const url = `https://api.github.com/repos/${owner}/${repo}/contents/data.json`;
    try {
        const headers = { "Authorization": "Bearer " + token, "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
        const init = { method: req.method, headers };
        if (req.method === "PUT" || req.method === "POST") {
            headers["Content-Type"] = "application/json";
            init.body = JSON.stringify(typeof req.body === "string" ? JSON.parse(req.body) : req.body);
        }
        const r = await fetch(url, init);
        const j = await r.json();
        res.status(r.status).json(j);
    } catch (e) {
        res.status(500).json({ message: String(e) });
    }
}
