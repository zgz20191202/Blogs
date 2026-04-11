import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative } from "../util/path"
import { i18n } from "../i18n"
import { classNames } from "../util/lang"

interface Options {
  links: Record<string, string>
}

export default ((userOpts?: Options) => {
  const Navbar: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
    const opts: Options = {
      links: userOpts?.links ?? {
        Home: "/",
        Blog: "/posts",
      },
    }

    return (
      <nav class={classNames(displayClass, "navbar")}>
        <div class="navbar-links">
          {Object.entries(opts.links).map(([text, link]) => (
            <a href={resolveRelative(fileData.slug!, link as any)} class="navbar-link">
              {text}
            </a>
          ))}
        </div>
      </nav>
    )
  }

  Navbar.css = `
  .navbar {
    display: flex;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--lightgray);
    padding-bottom: 0.5rem;
  }
  .navbar-links {
    display: flex;
    gap: 2rem;
  }
  .navbar-link {
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.1rem;
    color: var(--secondary);
    text-decoration: none;
    border: none !important;
  }
  .navbar-link:hover {
    color: var(--tertiary);
    background: transparent !important;
  }
  `
  return Navbar
}) satisfies QuartzComponentConstructor
