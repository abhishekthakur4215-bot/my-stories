
"use client";

import { useEffect, useState } from "react";
import type { Blog } from "@/types/blog";

import Select from "@/components/blog";
import Multiselect from "@/components/category";
import Singleselect from "@/components/status";
import DatePickerDemo from "@/components/daterange";
import StoriesTable from "@/components/StoriesTable";
import CreateStoryModal from "@/components/createStoryModal";
import Writtenstory from "@/components/writtenstory";

interface StoriesFiltersProps {
  blogs: Blog[];
}

export default function StoriesFilters({
  blogs,
}: StoriesFiltersProps) {

  const [selectedType, setSelectedType] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  const [modalType, setModalType] = useState<
    "create" | "written" | "edit" | null
  >(null);

  // Sync API blogs with local state without calling setState inside an effect
  const [prevBlogs, setPrevBlogs] = useState<Blog[]>(blogs);
  const [localBlogs, setLocalBlogs] = useState<Blog[]>(blogs);

  if (blogs !== prevBlogs) {
    setPrevBlogs(blogs);
    setLocalBlogs(blogs);
  }

  // Persist current stories list in sessionStorage so /story-preview/[id] can render created/edited stories
  useEffect(() => {
    try {
      sessionStorage.setItem("mystories_blogs", JSON.stringify(localBlogs));
    } catch {
      // Ignore storage quota errors
    }
  }, [localBlogs]);

  // Handle newly created story
  const handleCreateStory = (story: Omit<Blog, "blog_id">) => {

    const newBlog: Blog = {
      ...story,

      blog_id:
        Math.max(0, ...localBlogs.map((blog) => blog.blog_id)) + 1,
    };

    // Add new blog at the top
    setLocalBlogs((prev) => [
      newBlog,
      ...prev,
    ]);

    // Close written story page
    setModalType(null);
  };

  const handleEditStory = (blog: Blog) => {
    setSelectedBlog(blog);
    setModalType("edit");
  };

  const handleDuplicateStory = (blog: Blog) => {
    const newId = Math.max(0, ...localBlogs.map((item) => item.blog_id)) + 1;
    const duplicatedBlog: Blog = {
      ...blog,
      blog_id: newId,
      blog_title: `${blog.blog_title} (Copy)`,
      posted_date: new Date().toISOString().split("T")[0],
      view_count: 0,
      like_count: 0,
    };

    setLocalBlogs((prev) => [duplicatedBlog, ...prev]);
  };

  const handleUpdateStory = (story: Omit<Blog, "blog_id">) => {
    if (!selectedBlog) return;

    setLocalBlogs((prev) =>
      prev.map((blog) =>
        blog.blog_id === selectedBlog.blog_id
          ? {
              ...blog,
              ...story,
              blog_id: selectedBlog.blog_id,
            }
          : blog
      )
    );

    setSelectedBlog(null);
    setModalType(null);
  };

  return (
    <>
      <div className="my-stories-toolbar">

        <div className="my-stories-filters">

          <div className="my-stories-filter-item">
            <Select
              selectedType={selectedType}
              onChange={setSelectedType}
            />
          </div>

          <div className="my-stories-filter-item">
            <Multiselect
              selectedCategories={selectedCategories}
              onChange={setSelectedCategories}
            />
          </div>

          <div className="my-stories-filter-item">
            <Singleselect
              selectedStatus={selectedStatus}
              onChange={setSelectedStatus}
            />
          </div>

          <div className="my-stories-filter-item">
            <DatePickerDemo
              fromDate={fromDate}
              toDate={toDate}
              onDateChange={(from, to) => {
                setFromDate(from);
                setToDate(to);
              }}
            />
          </div>

        </div>

        <button
          className="create-story-btn"
          onClick={() => setModalType("create")}
        >
          <span>+</span>
          Create New Story
        </button>

      </div>

      {/* Stories Table */}

      <StoriesTable
        blogs={localBlogs}
        selectedType={selectedType}
        selectedCategories={selectedCategories}
        selectedStatus={selectedStatus}
        fromDate={fromDate}
        toDate={toDate}
        onEdit={handleEditStory}
        onDuplicate={handleDuplicateStory}
      />

      {/* Create Story Modal */}

      {modalType === "create" && (
        <div className="create-story-overlay">

          <div className="create-story-content">

            <button
              className="close-story-modal"
              onClick={() => setModalType(null)}
            >
              ✕
            </button>

            <CreateStoryModal
              onUpload={() => setModalType("written")}
            />

          </div>

        </div>
      )}

      {/* Written Story Page */}

      {modalType === "written" && (
        <div className="writtenstory-fullscreen">

          <Writtenstory
            onBack={() => setModalType(null)}
            onNext={handleCreateStory}
          />

        </div>
      )}

      {modalType === "edit" && selectedBlog && (
  <div className="writtenstory-fullscreen">

    <Writtenstory
      key={selectedBlog.blog_id}
      initialData={selectedBlog}
      isEditMode={true}
      onBack={() => {
        setSelectedBlog(null);
        setModalType(null);
      }}
      onNext={handleCreateStory}
      onUpdate={handleUpdateStory}
    />

  </div>
)}

    </>
  );
}
