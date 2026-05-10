import https from "https";

// Image IDs used in this project — maintain this list manually alongside the source
const UNSPLASH_IDS = [
  "photo-1558769132-cb1aea458c5e", // Boutique interior
  "photo-1567401893414-76b7b1e5a7a5", // Fitting room
  "photo-1570655652364-2e0a67455ac6", // Elegant lingerie
  "photo-1519741497674-611481863552", // Bridal prep
];

const ID_REGEX = /^photo-[a-zA-Z0-9_-]{10,}$/;

function checkUrl(url: string): Promise<number> {
  return new Promise((resolve) => {
    const req = https.request(url, { method: "HEAD" }, (res) => {
      resolve(res.statusCode ?? 0);
    });
    req.on("error", () => resolve(0));
    req.setTimeout(8000, () => {
      req.destroy();
      resolve(0);
    });
    req.end();
  });
}

async function main() {
  let failed = 0;

  for (const id of UNSPLASH_IDS) {
    if (!ID_REGEX.test(id)) {
      console.error(`INVALID ID FORMAT: ${id}`);
      failed++;
      continue;
    }
    const url = `https://images.unsplash.com/${id}?w=10`;
    const status = await checkUrl(url);
    if (status === 200 || status === 301 || status === 302) {
      console.log(`OK  [${status}] ${id}`);
    } else {
      console.error(`FAIL [${status}] ${id}`);
      failed++;
    }
  }

  if (failed > 0) {
    console.error(`\n${failed} image(s) failed verification.`);
    process.exit(1);
  } else {
    console.log(`\nAll ${UNSPLASH_IDS.length} image(s) verified.`);
    process.exit(0);
  }
}

main();
