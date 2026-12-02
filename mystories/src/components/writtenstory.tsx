
"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import type { Blog } from "@/types/blog";
import "./writtenstory.css";

const categories = [
  "Volunteering",
  "Experiential Learning",
  "Skill Development",
  "Youth Leadership",
  "Innovation & Entrepreneurship",
  "Community Development",
  "Environment & Sustainability",
  "Health & Wellness",
  "Sports & Fitness",
  "Arts, Culture & Heritage",
  "Government Campaigns",
  "Success & Achievements",
];

interface WrittenstoryProps {
  onBack: () => void;
  onNext: (story: Omit<Blog, "blog_id">) => void;

   initialData?: Blog | null;
  isEditMode?: boolean;

  onUpdate?: (story: Omit<Blog, "blog_id">) => void;
}

const Writtenstory = ({
  onBack,
  onNext,
  initialData = null,
  isEditMode = false,
  onUpdate,
}: WrittenstoryProps) => {

  const [storyType, setStoryType] = useState(
    initialData?.story_type || (initialData ? "Blog" : "Article")
  );
  const [title, setTitle] = useState(initialData?.blog_title || "");
  const [selectedCategory, setSelectedCategory] = useState(
    initialData?.category_name || ""
  );
  const [image, setImage] = useState<File | null>(null);
  const [objectUrl, setObjectUrl] = useState("");
  const [removeInitialImage, setRemoveInitialImage] = useState(false);
  const [authorBio, setAuthorBio] = useState(initialData?.author_bio || "");
  const [error, setError] = useState("");

  const [validationErrors, setValidationErrors] = useState({
    title: "",
    category: "",
    image: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Revoke object URL when replaced or unmounted
  useEffect(() => {
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [objectUrl]);

  const initialCoverImage = removeInitialImage
    ? ""
    : initialData?.blog_cover_image || "";
  const imagePreview = objectUrl || initialCoverImage;

  // Next Button Validation and Functionality
  const handleNext = async () => {

    const hasCoverImage = Boolean(image || initialCoverImage);

    const errors = {
      title: title.trim()
        ? ""
        : "Story title is required",

      category: selectedCategory.trim()
        ? ""
        : "Category is required",

      image: hasCoverImage
        ? ""
        : "Cover image is required",
    };

    setValidationErrors(errors);

    const hasErrors = Object.values(errors).some(
      (error) => error !== ""
    );

    if (hasErrors || !hasCoverImage) return;

    setIsSubmitting(true);
    setError("");

    try {

      // Convert Image into Base64
      const imageBase64 = image
  ? await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          reject(new Error("Image conversion failed"));
        }
      };

      reader.onerror = () => reject(new Error("Unable to read image"));

      reader.readAsDataURL(image);
    })
  : initialCoverImage;

      // Prepare Blog Data
     const newStory: Omit<Blog, "blog_id"> = {
  blog_title: title.trim(),
  story_type: storyType,
  blog_cover_image: imageBase64,
  category_name: selectedCategory,
  author_bio: authorBio.trim(),

  posted_date:
    initialData?.posted_date ||
    new Date().toISOString().split("T")[0],

  blog_status: initialData?.blog_status ?? 0,
};

      if (isEditMode) {
        onUpdate?.(newStory);
      } else {
        onNext(newStory);
      }

    } catch (err) {

      console.error("Story creation error:", err);

      setError(
        "Unable to process image. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  // Image Validation
  const handleImage = (file?: File) => {

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(
        "Please select JPG, JPEG, PNG or WEBP image."
      );
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError(
        "Image size should not exceed 5 MB."
      );
      return;
    }

    setError("");
    setImage(file);
    setRemoveInitialImage(false);
    setObjectUrl(URL.createObjectURL(file));

    setValidationErrors((prev) => ({
      ...prev,
      image: "",
    }));
  };

  // File Input Handler
  const handleFileChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {

    handleImage(event.target.files?.[0]);

    event.target.value = "";
  };

  // Drag and Drop Handler
  const handleDrop = (
    event: DragEvent<HTMLDivElement>
  ) => {

    event.preventDefault();

    handleImage(event.dataTransfer.files?.[0]);
  };

  return (
    <div className="writtenstory-page">

      {/* Page Heading */}
      <div className="writtenstory-heading">

        <h1>
  {isEditMode ? "Edit Written Story" : "Create Written Story"}
</h1>

        <p>
          Share inspiring journeys, achievements, and impact stories
          through articles.
        </p>

      </div>

      {/* Main Form */}
      <div className="writtenstory-card">

        {/* Section Heading */}
        <div className="writtenstory-section-heading">

          <span className="writtenstory-step">1</span>

          <div>
            <h2>Story Details</h2>
            <p>
              Basic information required to create the story.
            </p>
          </div>

        </div>

        {/* Story Type */}
        <div className="writtenstory-field">

          <label className="writtenstory-label">
            Select Story Type <span>*</span>
          </label>

          <div className="writtenstory-radio-group">

            <label className="ux4g-radio ux4g-radio-m">

              <input
                className="ux4g-radio-input group-demo-rb"
                name="r_group"
                type="radio"
                value="Article"
                checked={storyType === "Article"}
                onChange={() => setStoryType("Article")}
              />

              <div className="ux4g-radio-control">
                <span className="ux4g-radiomark"></span>
              </div>

              <div className="ux4g-radio-content">
                <div className="ux4g-radio-header">
                  <span className="ux4g-radio-label">
                    Article
                  </span>
                </div>
              </div>

            </label>

            <label className="ux4g-radio ux4g-radio-m">

              <input
                className="ux4g-radio-input group-demo-rb"
                name="r_group"
                type="radio"
                value="Blog"
                checked={storyType === "Blog"}
                onChange={() => setStoryType("Blog")}
              />

              <div className="ux4g-radio-control">
                <span className="ux4g-radiomark"></span>
              </div>

              <div className="ux4g-radio-content">
                <div className="ux4g-radio-header">
                  <span className="ux4g-radio-label">
                    Blog
                  </span>
                </div>
              </div>

            </label>

          </div>
        </div>

        {/* Story Title */}
        <div className="writtenstory-field">

          <label
            className="writtenstory-label"
            htmlFor="storyTitle"
          >
            Story Title <span>*</span>
          </label>

          <div className="writtenstory-counter-input">

            <input
              className="ux4g-input-input"
              id="storyTitle"
              type="text"
              placeholder="Enter success story title"
              maxLength={100}
              value={title}
              onChange={(e) => {

                setTitle(e.target.value);

                setValidationErrors((prev) => ({
                  ...prev,
                  title: "",
                }));

              }}
            />

            <span>{title.length}/100</span>

          </div>

          {validationErrors.title && (
            <p className="writtenstory-error">
              {validationErrors.title}
            </p>
          )}

        </div>

        {/* Category */}
        <div className="writtenstory-field">

          <label className="writtenstory-label">
            Category <span>*</span>
          </label>

          <div className="writtenstory-category-list">

            {categories.map((category) => (

              <button
                key={category}
                type="button"
                className={`writtenstory-category ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => {

                  setSelectedCategory(category);

                  setValidationErrors((prev) => ({
                    ...prev,
                    category: "",
                  }));

                }}
              >
                {category}
              </button>

            ))}

          </div>

          {validationErrors.category && (
            <p className="writtenstory-error">
              {validationErrors.category}
            </p>
          )}

        </div>

        {/* Cover Image Upload */}
        <div className="writtenstory-field">

          <label className="writtenstory-label">
            Cover Image Upload <span>*</span>
          </label>

          <div
            className={`writtenstory-upload-box ${
              image ? "has-image" : ""
            }`}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >

            {imagePreview ? (

              <div className="writtenstory-preview-wrapper">

                <img
                  src={imagePreview}
                  alt="Cover Image Preview"
                  className="writtenstory-preview-image"
                />

                <div className="writtenstory-image-footer">

                  <p className="writtenstory-image-name">
                    {image?.name}
                  </p>

                  <div className="writtenstory-image-actions">

                    <button
                      type="button"
                      className="writtenstory-change-button"
                      onClick={() =>
                        fileInputRef.current?.click()
                      }
                    >
                      Change Image
                    </button>

                    <button
                      type="button"
                      className="writtenstory-remove-button"
                      onClick={() => {

                        setImage(null);
                        setObjectUrl("");
                        setRemoveInitialImage(true);
                        setError("");

                        setValidationErrors((prev) => ({
                          ...prev,
                          image: "",
                        }));

                        if (fileInputRef.current) {
                          fileInputRef.current.value = "";
                        }

                      }}
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </div>

            ) : (

              <>
                <svg
                  className="writtenstory-upload-icon"
                  viewBox="0 0 32 32"
                  width="32"
                  height="32"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10 22c-3.3 0-6-2.5-6-5.6-0-2.8 2-5.1 4.7-5.5C9.5 7.7 12.4 5.5 16 5.5c4.1 0 7.5 2.9 8.2 6.7 2.3.4 4 2.3 4 4.6 0 2.6-2.2 4.7-5 4.7H10Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />

                  <path
                    d="M16 14v8M12.5 17.5 16 14l3.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <h3>Drop file here</h3>

                <p>
                  File type: JPG, JPEG, PNG, WEBP · Max size: 5 MB
                </p>

                <div className="writtenstory-or">
                  <span></span>
                  Or
                  <span></span>
                </div>

                <button
                  type="button"
                  className="writtenstory-upload-button"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                >
                  <svg
                    className="writtenstory-upload-icon"
                    viewBox="0 0 32 32"
                    width="22"
                    height="22"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 22c-3.3 0-6-2.5-6-5.6-0-2.8 2-5.1 4.7-5.5C9.5 7.7 12.4 5.5 16 5.5c4.1 0 7.5 2.9 8.2 6.7 2.3.4 4 2.3 4 4.6 0 2.6-2.2 4.7-5 4.7H10Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />

                    <path
                      d="M16 14v8M12.5 17.5 16 14l3.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  Upload
                </button>

              </>

            )}

            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              hidden
              onChange={handleFileChange}
            />

          </div>

          {error && (
            <p className="writtenstory-error">
              {error}
            </p>
          )}

          {validationErrors.image && (
            <p className="writtenstory-error">
              {validationErrors.image}
            </p>
          )}

        </div>

        {/* Author Bio */}
        <div className="writtenstory-field">

          <label
            className="writtenstory-label"
            htmlFor="authorBio"
          >
            Author Bio{" "}
            <span className="optional-text">
              (Optional)
            </span>
          </label>

          <div className="writtenstory-author-wrapper">

            <textarea
              className="writtenstory-author-bio"
              id="authorBio"
              placeholder="Write a short bio about the author"
              value={authorBio}
              onChange={(e) => {

                const value = e.target.value;

                const words = value
                  .trim()
                  .split(/\s+/)
                  .filter(Boolean);

                if (words.length <= 500) {
                  setAuthorBio(value);
                } else {
                  setAuthorBio(
                    words.slice(0, 500).join(" ")
                  );
                }

              }}
            />

            <span className="writtenstory-author-counter">

              {authorBio.trim()
                ? authorBio.trim().split(/\s+/).filter(Boolean).length
                : 0}/500

            </span>

          </div>
        </div>

        {/* Back and Next Buttons */}
        <div className="writtenstory-navigation">

          <button
            type="button"
            className="writtenstory-back-button"
            onClick={onBack}
            disabled={isSubmitting}
          >
            Back
          </button>

          <button
  type="button"
  className="writtenstory-next-button"
  onClick={handleNext}
  disabled={isSubmitting}
>
  {isSubmitting
    ? "Processing..."
    : isEditMode
      ? "Update Story"
      : "Next"}
</button>

        </div>

      </div>
    </div>
  );
};

export default Writtenstory;
