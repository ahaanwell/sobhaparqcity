import Link from "next/link";

const INTERNAL_ORIGIN = "https://www.sobhaparqcity.in";
const INTERNAL_LINK_TARGETS = [
  { href: "/sobha-bellahalli", pattern: /\bSobha\s+Bellahalli\b/i },
  { href: "/sobha-chikkagubbi", pattern: /\bSobha\s+Chikkagubbi\b/i },
  { href: "/sobha-bagalur", pattern: /\bSobha\s+Bagalur\b/i },
  { href: "/sobha-kannuru", pattern: /\bSobha\s+Kannuru\b/i },
  { href: "/property-in-bellahalli", pattern: /\bproperty\s+in\s+Bellahalli\b/i },
  { href: "/property-in-chikkagubbi", pattern: /\bproperty\s+in\s+Chikkagubbi\b/i },
  { href: "/property-in-bagalur", pattern: /\bproperty\s+in\s+Bagalur\b/i },
  { href: "/property-in-kannuru", pattern: /\bproperty\s+in\s+Kannuru\b/i },
  { href: "/2-bhk-apartments-in-hennur-road", pattern: /\b2\s+BHK\s+apartments?\b/i },
  { href: "/3-bhk-apartments-in-hennur-road", pattern: /\b3\s+BHK\s+apartments?\b/i },
  { href: "/hennur-road-vs-outer-ring-road", pattern: /\bOuter Ring Road\b/i },
  { href: "/hennur-road-vs-whitefield", pattern: /\bWhitefield\b/i },
  { href: "/north-bangalore-vs-east-bangalore", pattern: /\bNorth\s+(?:and|vs\.?|versus)\s+East\s+Bangalore\b/i },
  { href: "/hennur-road-vs-yelahanka", pattern: /\bYelahanka\b/i },
  { href: "/hennur-road-vs-thanisandra", pattern: /\bThanisandra\b/i },
  { href: "/hennur-road-vs-hebbal", pattern: /\bHebbal\b/i },
  { href: "/hennur-new-launch", pattern: /\bHennur\s+new[- ]launch\b/i },
  { href: "/pre-launch-update", pattern: /\bpre[- ]launch(?:\s+update)?\b/i },
  { href: "/download-brochure", pattern: /\b(?:project\s+)?brochure\b/i },
  { href: "/payment-plan", pattern: /\bpayment\s+(?:plan|schedule|terms)\b/i },
  { href: "/direction", pattern: /\b(?:directions?|location map)\b/i },
  { href: "/office", pattern: /\boffices?\b/i },
  { href: "/rent", pattern: /\b(?:rent|rental)\b/i },
  { href: "/possession-date", pattern: /\bpossession\s+(?:date|timeline)\b/i },
  { href: "/connectivity", pattern: /\bconnectivity\b/i },
  { href: "/project-plan", pattern: /\bproject plan\b/i },
  { href: "/rera", pattern: /\bRERA\b/i },
  { href: "/reviews", pattern: /\breviews?\b/i },
  { href: "/privacy-policy", pattern: /\bprivacy policy\b/i },
  { href: "/disclaimer", pattern: /\bdisclaimer\b/i },
  { href: "/contact", pattern: /\bcontact\s+(?:us|the team|page)\b/i },
  { href: "/about", pattern: /\babout\s+(?:the\s+)?Sobha Parq City\b/i },
  { href: "/master-plan", pattern: /\bmaster plan\b/i },
  { href: "/floor-plan", pattern: /\bfloor plans?\b/i },
  { href: "/amenities", pattern: /\bamenities\b/i },
  { href: "/location", pattern: /\b(?:project\s+)?location\b/i },
  { href: "/price", pattern: /\b(?:price list|prices?|pricing)\b/i },
  { href: "/apartments", pattern: /\bapartments?\b/i },
  { href: "/hennur", pattern: /\bHennur\b/i },
  { href: "/bangalore", pattern: /\b(?:Bangalore|Bengaluru)\b/i },
  { href: "/", pattern: /\bSobha Parq City\b/i },
];

function getInternalPath(href) {
  const absoluteMatch = /^https?:\/\/(?:www\.)?sobhaparqcity\.in(\/[^?#]*)?/i.exec(href);
  const path = href.startsWith("/")
    ? href.split(/[?#]/)[0]
    : absoluteMatch
      ? absoluteMatch[1] || "/"
      : null;
  return path ? path.replace(/\/+$/, "") || "/" : null;
}

function linkifyParagraphs(html, slug) {
  if (typeof html !== "string") return html;

  const usedPaths = new Set([`/${slug}`.replace(/\/+$/, "") || "/"]);
  const existingHrefPattern = /<a\b[^>]*\bhref\s*=\s*(["'])(.*?)\1/gi;
  for (const match of html.matchAll(existingHrefPattern)) {
    const path = getInternalPath(match[2]);
    if (path) usedPaths.add(path);
  }

  return html.replace(/(<p\b[^>]*>)([\s\S]*?)(<\/p\s*>)/gi, (_paragraph, open, content, close) => {
    let insideLink = false;
    const linkedContent = content.replace(/<[^>]*>|[^<]+/g, (token) => {
      if (token.startsWith("<")) {
        if (/^<a\b/i.test(token)) insideLink = true;
        if (/^<\/a\b/i.test(token)) insideLink = false;
        return token;
      }
      if (insideLink) return token;

      const matches = [];
      for (const target of INTERNAL_LINK_TARGETS) {
        if (usedPaths.has(target.href)) continue;
        const match = target.pattern.exec(token);
        if (!match) continue;

        const start = match.index;
        const end = start + match[0].length;
        if (matches.some((item) => start < item.end && end > item.start)) continue;

        matches.push({ start, end, href: target.href, text: match[0] });
        usedPaths.add(target.href);
      }

      matches.sort((first, second) => first.start - second.start);
      let output = "";
      let cursor = 0;
      for (const match of matches) {
        output += `${token.slice(cursor, match.start)}<a href="${match.href}" class="seo-internal-link">${match.text}</a>`;
        cursor = match.end;
      }
      return output + token.slice(cursor);
    });

    return `${open}${linkedContent}${close}`;
  });
}

const toLocalImage = (cloudinaryUrl) => {

  if (!cloudinaryUrl) return "/images/default.jpg"; 
  return cloudinaryUrl.replace(
    'https://res.cloudinary.com/djdp6aloi/image/upload',
    '/images'
  );
};

export default function BlogDetailsPage({ blogData, slug }) {
  const linkedContent = linkifyParagraphs(blogData?.content, slug);

  return (
    <main className="bg-white">
      <div className=" tracking-widest text-sm md:text-base mb-2 bg-gray-500 flex justify-center items-center py-12 text-white">
          <Link href="/" className="hover:text-gray-300">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span>{blogData?.title}</span>
        </div>
        <article className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold leading-tight text-gray-900 mb-6">
          {blogData?.title}
        </h1>
      <img 
      className="rounded"
      src={toLocalImage(blogData?.featuredImage?.url)} alt={blogData?.title} />

      <div
        className="blog-content mt-5 text-gray-700"
        dangerouslySetInnerHTML={{ __html: linkedContent }}
      />
    </article>
    </main>
  );
}