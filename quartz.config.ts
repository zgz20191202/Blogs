import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

const config: QuartzConfig = {
  configuration: {
    pageTitle: "TERMINAL_BLOG",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "goatcounter",
      websiteId: "terminalblog", 
    },
    locale: "en-US",
    baseUrl: "zgz20191202.github.io/Blogs",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Courier New",
        body: "Courier New",
        code: "Courier New",
      },
      colors: {
        lightMode: {
          light: "#000000",
          lightgray: "#003300",
          gray: "#00FF41",
          darkgray: "#00FF41",
          dark: "#00FF41",
          secondary: "#00FF41",
          tertiary: "#00FF41",
          highlight: "rgba(0, 255, 65, 0.15)",
          textHighlight: "#00FF4188",
        },
        darkMode: {
          light: "#000000",
          lightgray: "#003300",
          gray: "#00FF41",
          darkgray: "#00FF41",
          dark: "#00FF41",
          secondary: "#00FF41",
          tertiary: "#00FF41",
          highlight: "rgba(0, 255, 65, 0.15)",
          textHighlight: "#00FF4188",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-dark",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
