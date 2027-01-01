import "./AboutLoadingSkeleton.css";

const SkeletonLine = ({ className = "", width = "100%" }) => (
  <span
    className={`about-skeleton-line ${className}`}
    style={{ width }}
    aria-hidden="true"
  />
);

const SkeletonHeading = () => (
  <div className="about-skeleton-heading" aria-hidden="true">
    <SkeletonLine width="min(15rem, 55vw)" />
    <SkeletonLine className="about-skeleton-underline" width="4rem" />
  </div>
);

const AboutSkeleton = ({ variant }) => {
  if (variant === "about") {
    return (
      <>
        <div className="about-skeleton-about-grid">
          <div className="about-skeleton-panel about-skeleton-intro">
            <SkeletonLine width="65%" />
            <SkeletonLine width="95%" />
            <SkeletonLine width="88%" />
            <SkeletonLine width="72%" />
            <div className="about-skeleton-stats">
              {[1, 2, 3].map((item) => (
                <SkeletonLine key={item} />
              ))}
            </div>
            <SkeletonLine width="42%" />
            <div className="about-skeleton-tags">
              {[1, 2, 3, 4].map((item) => (
                <SkeletonLine key={item} />
              ))}
            </div>
          </div>
          <div className="about-skeleton-panel about-skeleton-profile">
            <span className="about-skeleton-avatar" aria-hidden="true" />
            <SkeletonLine width="60%" />
            <SkeletonLine width="75%" />
            <SkeletonLine width="50%" />
          </div>
        </div>
      </>
    );
  }

  if (variant === "skills") {
    return (
      <div className="about-skeleton-grid about-skeleton-skills">
        {[1, 2, 3, 4, 5, 6].map((card) => (
          <div className="about-skeleton-panel" key={card}>
            <SkeletonLine width="68%" />
            {[1, 2, 3, 4].map((line) => (
              <SkeletonLine key={line} width={`${100 - line * 8}%`} />
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (variant === "education") {
    return (
      <div className="about-skeleton-list">
        {[1, 2, 3].map((card) => (
          <div className="about-skeleton-panel" key={card}>
            <SkeletonLine width="35%" />
            <SkeletonLine width="72%" />
            <SkeletonLine width="52%" />
            <SkeletonLine width="90%" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="about-skeleton-grid about-skeleton-achievements">
        {[1, 2, 3].map((card) => (
          <div className="about-skeleton-panel" key={card}>
            <SkeletonLine width="45%" />
            <SkeletonLine width="78%" />
            <SkeletonLine width="92%" />
            <SkeletonLine width="62%" />
          </div>
        ))}
      </div>
      <div className="about-skeleton-panel about-skeleton-summary">
        <SkeletonLine width="38%" />
        <SkeletonLine width="88%" />
        <SkeletonLine width="72%" />
      </div>
    </>
  );
};

const AboutLoadingSkeleton = ({ variant = "about" }) => (
  <section
    className={`about-loading-skeleton about-loading-skeleton--${variant}`}
    role="status"
    aria-label={`Loading ${variant} content`}
    aria-busy="true"
  >
    <SkeletonHeading />
    <AboutSkeleton variant={variant} />
  </section>
);

export default AboutLoadingSkeleton;
