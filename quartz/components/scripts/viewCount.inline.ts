document.addEventListener("nav", async (e: any) => {
  const currentSlug = e.detail?.url || window.location.pathname
  // Normalize slug to match how Quartz generates slugs
  let normalizedCurrentSlug = currentSlug.replace(/^\/Blogs\//, "").replace(/^\/|\/$/g, "") || "index"
  if (normalizedCurrentSlug === "Blogs") normalizedCurrentSlug = "index"

  const viewCountElements = document.querySelectorAll(".view-count")
  
  for (const el of viewCountElements) {
    const slug = el.getAttribute("data-slug")
    if (!slug) continue
    
    // Sanitize slug for API (alphanumeric and dashes)
    const sanitizedSlug = slug.replace(/[^a-zA-Z0-9-]/g, "-").toLowerCase()
    if (sanitizedSlug.length < 3) continue // Skip if too short
    const namespace = "zgz20191202-blogs"
    
    // If this element corresponds to the current page being viewed, increment it
    const isCurrentPage = slug === normalizedCurrentSlug
    const endpoint = isCurrentPage ? "up" : ""
    
    try {
      const res = await fetch(`https://api.counterapi.dev/v1/${namespace}/${sanitizedSlug}/${endpoint}`)
      if (res.ok) {
        const data = await res.json()
        el.textContent = `${data.count} views`
      }
    } catch (err) {
      console.error("Failed to fetch view count", err)
    }
  }
})
