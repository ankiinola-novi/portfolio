import { useState } from 'react'

/**
 * Featured project preview. Real captures render when `captures` is populated;
 * otherwise this is an explicit, designed placeholder rather than a fake
 * screenshot of an application that has not been captured yet.
 */
export function ProjectPreview({ project }) {
  const captures = project.captures ?? []
  const [active, setActive] = useState(0)

  return (
    <figure className="capture">
      <div className="capture-chrome">
        <span className="capture-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="capture-address">cbz-editor / local workspace</span>
        <span className="capture-badge">LOCAL</span>
      </div>

      <div className="capture-body">
        {captures.length ? (
          <div className="capture-real">
            <img src={captures[active]} alt={`${project.title} interface capture ${active + 1}`} />
          </div>
        ) : (
          <>
            <div className="capture-stack" aria-hidden="true">
              <span className="capture-page capture-page--back" />
              <span className="capture-page capture-page--mid" />
              <span className="capture-page capture-page--front">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="capture-crop" />
            </div>
            <div className="capture-label">
              <span className="capture-kicker">Interface captures</span>
              <span className="capture-note">
                Screenshot placeholder · replace with real app captures
              </span>
            </div>
          </>
        )}

        <i className="capture-corner capture-corner--tl" aria-hidden="true" />
        <i className="capture-corner capture-corner--tr" aria-hidden="true" />
        <i className="capture-corner capture-corner--bl" aria-hidden="true" />
        <i className="capture-corner capture-corner--br" aria-hidden="true" />
      </div>

      {captures.length > 1 && (
        <div className="capture-thumbs">
          {captures.map((src, index) => (
            <button
              key={src}
              type="button"
              className={index === active ? 'is-active' : ''}
              onClick={() => setActive(index)}
              aria-label={`Show capture ${index + 1}`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}

      <figcaption className="capture-foot">
        <span>CBZ / IMPORT · CROP · EXPORT</span>
        <span>FIG. 01</span>
      </figcaption>
    </figure>
  )
}
