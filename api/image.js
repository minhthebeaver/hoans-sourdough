const IMAGE_SOURCES = Object.freeze({
  hero: "https://images.unsplash.com/photo-1767065887975-a09671b8d683?auto=format&fit=crop&fm=webp&w=1800&q=84",
  story: "https://images.unsplash.com/photo-1767065887263-875cb23a2339?auto=format&fit=crop&fm=webp&w=1400&q=84",
  classic: "https://images.unsplash.com/photo-1775591648306-9d1889c0b019?auto=format&fit=crop&fm=webp&w=900&q=82",
  multigrain: "https://images.unsplash.com/photo-1767065887263-875cb23a2339?auto=format&fit=crop&fm=webp&w=900&q=82",
  cranberry: "https://mylluvia.com/cdn/shop/files/CranberryWalnutSourdough.png?v=1766938999&width=900",
  wholegrain: "https://images.unsplash.com/photo-1767065888047-b2264073364b?auto=format&fit=crop&fm=webp&w=900&q=82"
});

export default async function handler(request, response) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.setHeader("Allow", "GET, HEAD");
    return response.status(405).end("Method Not Allowed");
  }

  const name = typeof request.query?.name === "string" ? request.query.name : "";
  const source = IMAGE_SOURCES[name];

  if (!source) {
    return response.status(404).json({ error: "Image not found" });
  }

  try {
    const upstream = await fetch(source, {
      headers: {
        "Accept": "image/webp,image/avif,image/png,image/jpeg,*/*;q=0.8",
        "User-Agent": "HoansSourdoughImageDelivery/1.0"
      },
      signal: AbortSignal.timeout(8000)
    });

    if (!upstream.ok) {
      return response.status(502).json({ error: "Image source temporarily unavailable" });
    }

    const contentType = upstream.headers.get("content-type") || "application/octet-stream";
    if (!contentType.toLowerCase().startsWith("image/")) {
      return response.status(502).json({ error: "Upstream response is not an image" });
    }

    const image = Buffer.from(await upstream.arrayBuffer());

    response.setHeader("Content-Type", contentType);
    response.setHeader("Content-Length", String(image.length));
    response.setHeader("Cache-Control", "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=604800");
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Cross-Origin-Resource-Policy", "same-origin");
    response.status(200).send(image);
  } catch (error) {
    response.setHeader("Cache-Control", "no-store");
    response.status(502).json({ error: "Unable to load image" });
  }
}
