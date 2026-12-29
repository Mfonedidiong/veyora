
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
