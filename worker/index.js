
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // API health check
    if (url.pathname === "/api/health") {
      return Response.json({
        status: "ok",
        service: "VEYORA API",
        message: "VEYORA backend is running."
      });
    }

    // Get all active editorial categories
    if (url.pathname === "/api/categories") {
      try {
        const { results } = await env.veyora_db
          .prepare(
            `SELECT id, name, slug, description
             FROM categories
             WHERE is_active = 1
             ORDER BY id ASC`
          )
          .all();

        return Response.json({
          success: true,
          count: results.length,
          categories: results
        });
      } catch (error) {
        return Response.json(
          {
            success: false,
            error: "Unable to retrieve categories."
          },
          { status: 500 }
        );
      }
    }

    // Get published and verified stories
    if (url.pathname === "/api/articles") {
      try {
        const category = url.searchParams.get("category");
        const requestedLimit = Number.parseInt(
          url.searchParams.get("limit") || "20",
          10
        );

        const limit = Number.isNaN(requestedLimit)
          ? 20
          : Math.min(Math.max(requestedLimit, 1), 50);

        const { results } = await env.veyora_db
          .prepare(
            `SELECT
               a.id,
               a.title,
               a.slug,
               a.summary,
               a.body,
               a.region,
               a.country,
               a.story_type,
               a.image_url,
               a.first_published_at,
               a.last_updated_at,
               c.name AS category,
               c.slug AS category_slug
             FROM articles a
             INNER JOIN categories c
               ON a.category_id = c.id
             WHERE a.status = 'published'
               AND a.verification_status = 'verified'
               AND c.is_active = 1
               AND (? IS NULL OR c.slug = ?)
             ORDER BY a.first_published_at DESC
             LIMIT ?`
          )
          .bind(category, category, limit)
          .all();

        return Response.json({
          success: true,
          count: results.length,
          articles: results
        });
      } catch (error) {
        return Response.json(
          {
            success: false,
            error: "Unable to retrieve articles."
          },
          { status: 500 }
        );
      }
    }

    // Handle unknown API routes
    if (url.pathname.startsWith("/api/")) {
      return Response.json(
        { error: "API route not found" },
        { status: 404 }
      );
    }

    // Serve the existing website
    return env.ASSETS.fetch(request);
  }
};
