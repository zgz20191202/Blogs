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
  afterBody: [
    Component.Comments({
      provider: "giscus",
      options: {
        // You will need to fill these in with your own Giscus details
        // See https://giscus.app/ for instructions
        repo: "zgz20191202/Blogs",
        repoId: "R_kgDON-zBdw", // Placeholder - user needs to provide real ID
        category: "Announcements",
        categoryId: "DIC_kwDON-zBd84CnWst", // Placeholder - user needs to provide real ID
        mapping: "pathname",
        strict: true,
        reactionsEnabled: true,
        inputPosition: "bottom",
      },
    }),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [],
  right: [],
}
