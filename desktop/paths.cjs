const path = require("node:path");

/** Maps cyberdash://app/... to a packaged file; anything outside the game folder is refused. */
function resolveAsset(root, requestURL) {
  try {
    const url = new URL(requestURL);
    if (url.protocol !== "cyberdash:" || url.hostname !== "app") return null;
    const pathname = decodeURIComponent(url.pathname);
    if (pathname.includes("\0") || pathname.includes("\\")) return null;
    const asset = path.resolve(root, `.${pathname === "/" ? "/index.html" : pathname}`);
    const relative = path.relative(root, asset);
    return relative.startsWith("..") || path.isAbsolute(relative) ? null : asset;
  } catch {
    return null;
  }
}

module.exports = { resolveAsset };
