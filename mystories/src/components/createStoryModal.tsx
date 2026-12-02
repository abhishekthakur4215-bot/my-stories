
"use client";


interface CreateStoryModalProps {
  onUpload: () => void;
}

const CardDemo = ({ onUpload }: CreateStoryModalProps) => (
  <>
    <div className="create-story-modal">

      {/* Heading */}
      <h1>Create New Story</h1>

      <p>
        Select the type of content you want to publish on MY Bharat
      </p>

      {/* Written Story Card */}
      <div className="ux4g-card ux4g-o-hidden ux4g-card-solid ux4g-card-vertical">

        <div className="ux4g-card-body ux4g-d-flex ux4g-gap-x-m">

          {/* Icon */}
          <div className="ux4g-card-header-img ux4g-radius-l">
  <span
    aria-hidden="true"
    style={{
      display: "inline-block",
      width: "24px",
      height: "24px",
      flexShrink: 0,
      backgroundColor: "#F97316",
      maskImage:
        "url('https://cdn-beta.mybharats.in/mybharat/assets/img/success-stories_images/journeys/storiesicon.svg')",
      maskSize: "contain",
      maskRepeat: "no-repeat",
      maskPosition: "center",
      WebkitMaskImage:
        "url('https://cdn-beta.mybharats.in/mybharat/assets/img/success-stories_images/journeys/storiesicon.svg')",
      WebkitMaskSize: "contain",
      WebkitMaskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
    }}
  />
</div>

          {/* Content */}
          <div className="ux4g-card-body-inner ux4g-flex-1">

            <div className="card-tag-first ux4g-flex-wrap ux4g-d-flex ux4g-ai-center ux4g-pb-xs ux4g-gap-x-s ux4g-gap-y-s">
              <h3>Written Story</h3>
            </div>

            <div className="ux4g-d-flex ux4g-flex-column">

              <div className="card-group ux4g-d-flex ux4g-ai-center ux4g-pt-xs">
                <div className="ux4g-pb-none ux4g-pt-none ux4g-flex-1">
                  <p>
                    Share inspiring journeys, achievements, and impact
                    stories through articles.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="ux4g-card-footer">
          <button
            type="button"
            className="ux4g-btn-primary ux4g-btn-m ux4g-w-100"
            onClick={onUpload}
          >
            Upload Written Story
          </button>
        </div>

      </div>

    </div>
  </>
);


export default CardDemo;
