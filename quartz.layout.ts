import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { SimpleSlug } from "./quartz/util/path"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [
    Component.PageTitle(),
    Component.Search(),
  ],
  afterBody: [
    Component.ConditionalRender({
      component: Component.RecentNotes({
        title: "",
        limit: 10,
        filter: (f) => f.slug !== "index" && f.slug !== "" && !f.slug?.startsWith("tags/") && !f.slug?.startsWith("docs/"),
        showTags: false,
      }),
      condition: (props) => props.fileData.slug === "index",
    }),
    Component.Comments({
      provider: 'giscus',
      options: {
        // from data-repo
        repo: 'your-github-username/your-repo-name',
        // from data-repo-id
        repoId: 'YOUR_REPO_ID',
        // from data-category
        category: 'Announcements',
        // from data-category-id
        categoryId: 'YOUR_CATEGORY_ID',
      }
    }),
  ],
  footer: Component.Footer({
    links: {
      GitHub: "https://github.com/jackyzha0/quartz",
      "LinkedIn": "https://www.linkedin.com/in/lance-guanzheng-zhao/",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.Breadcrumbs(),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [],
  right: [],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [],
  right: [],
}
