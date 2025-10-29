import React, { useEffect, useState } from "react";
import "./AdminPanel.css";

export default function AdminPanel() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const emptyWeek = () => ({
    weekNumber: "",
    weekTitle: "",
    topics: [""],
    miniProject: "",
  });

  const [form, setForm] = useState({
    imageFile: null,
    imagePreview: "",
    title: "",
    duration: "",
    description: "",
    popular: false,
    outline: [emptyWeek()],
  });

  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/api/courses";

  useEffect(() => {
    fetchCourses();
    return () => {
      if (form.imagePreview) URL.revokeObjectURL(form.imagePreview);
    };
    // eslint-disable-next-line
  }, []);

  // ✅ Fetch all courses
  async function fetchCourses() {
    try {
      setLoading(true);
      const res = await fetch(API);
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error("Server did not return JSON. Check backend.");
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to load courses");
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("❌ Fetch error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Helpers
  const setField = (name, value) =>
    setForm((s) => ({ ...s, [name]: value }));

  const onImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (form.imagePreview) URL.revokeObjectURL(form.imagePreview);
    const preview = URL.createObjectURL(file);
    setForm({ ...form, imageFile: file, imagePreview: preview });
  };

  // Week/topic management
  const addWeek = () => setForm((s) => ({ ...s, outline: [...s.outline, emptyWeek()] }));
  const removeWeek = (wi) => setForm((s) => ({ ...s, outline: s.outline.filter((_, i) => i !== wi) }));
  const setWeekField = (wi, key, value) =>
    setForm((s) => ({
      ...s,
      outline: s.outline.map((w, i) => (i === wi ? { ...w, [key]: value } : w)),
    }));
  const addTopic = (wi) =>
    setForm((s) => ({
      ...s,
      outline: s.outline.map((w, i) =>
        i === wi ? { ...w, topics: [...w.topics, ""] } : w
      ),
    }));
  const setTopic = (wi, ti, value) =>
    setForm((s) => ({
      ...s,
      outline: s.outline.map((w, i) =>
        i === wi
          ? { ...w, topics: w.topics.map((t, idx) => (idx === ti ? value : t)) }
          : w
      ),
    }));
  const removeTopic = (wi, ti) =>
    setForm((s) => ({
      ...s,
      outline: s.outline.map((w, i) =>
        i === wi
          ? { ...w, topics: w.topics.filter((_, idx) => idx !== ti) }
          : w
      ),
    }));

  const resetForm = () => {
    if (form.imagePreview) URL.revokeObjectURL(form.imagePreview);
    setForm({
      imageFile: null,
      imagePreview: "",
      title: "",
      duration: "",
      description: "",
      popular: false,
      outline: [emptyWeek()],
    });
    setEditId(null);
    setError("");
  };

  const startEdit = (course) => {
    setEditId(course._id);
    setForm({
      imageFile: null,
      imagePreview: course.image
        ? course.image.startsWith("http")
          ? course.image
          : `http://localhost:5000${course.image}`
        : "",
      title: course.title || "",
      duration: course.duration || "",
      description: course.description || "",
      popular: !!course.popular,
      outline:
        Array.isArray(course.outline) && course.outline.length
          ? course.outline
          : [emptyWeek()],
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ✅ Proper handleSubmit (fixed JSON issue)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const fd = new FormData();
      if (form.imageFile) fd.append("image", form.imageFile);
      fd.append("title", form.title);
      fd.append("duration", form.duration);
      fd.append("description", form.description);
      fd.append("popular", form.popular);
      fd.append("outline", JSON.stringify(form.outline || []));

      const url = editId ? `${API}/${editId}` : API;
      const method = editId ? "PUT" : "POST";
      const res = await fetch(url, { method, body: fd });

      const contentType = res.headers.get("content-type") || "";
      let data = {};
      if (contentType.includes("application/json")) {
        data = await res.json();
      } else {
        const text = await res.text();
        throw new Error(`Unexpected response: ${text}`);
      }

      if (!res.ok) throw new Error(data?.error || data?.message || "Server error");

      await fetchCourses();
      resetForm();
      alert(data.message || (editId ? "Course updated!" : "Course created!"));
    } catch (err) {
      console.error("❌ Submit error:", err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ✅ handleDelete with improved JSON check
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      const contentType = res.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await res.json()
        : { message: await res.text() };
      if (!res.ok) throw new Error(data?.error || "Delete failed");
      await fetchCourses();
      alert(data.message || "Course deleted!");
    } catch (err) {
      console.error("❌ Delete error:", err);
      setError(err.message);
    }
  };

  return (
    <div className="ap-wrap">
      <div className="ap-container">
        <h1 className="ap-title">Admin Panel — Courses (All-in-one)</h1>

        {/* --- FORM --- */}
        <form className="ap-form" onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="ap-row">
            <label className="ap-label">Course Banner</label>
            <input type="file" accept="image/*" onChange={onImageChange} />
            {form.imagePreview && (
              <div className="ap-image-preview">
                <img src={form.imagePreview} alt="preview" />
              </div>
            )}
          </div>

          <div className="ap-row">
            <label className="ap-label">Title</label>
            <input required value={form.title} onChange={(e) => setField("title", e.target.value)} />
          </div>

          <div className="ap-row">
            <label className="ap-label">Duration</label>
            <input required value={form.duration} onChange={(e) => setField("duration", e.target.value)} placeholder="e.g. 3 Months" />
          </div>

          <div className="ap-row">
            <label className="ap-label">Short Description</label>
            <textarea rows="3" value={form.description} onChange={(e) => setField("description", e.target.value)} />
          </div>

          <div className="ap-row inline">
            <label className="ap-label">Popular</label>
            <input type="checkbox" checked={form.popular} onChange={(e) => setField("popular", e.target.checked)} />
          </div>

          <div className="ap-weeks">
            <div className="ap-weeks-header">
              <h3>Course Outline (Weeks)</h3>
              <button type="button" className="btn-add" onClick={addWeek}>+ Add Week</button>
            </div>

            {form.outline.map((w, wi) => (
              <div key={wi} className="ap-week">
                <div className="ap-week-row">
                  <input type="number" placeholder="Week #" value={w.weekNumber} onChange={(e) => setWeekField(wi, "weekNumber", e.target.value)} />
                  <input type="text" placeholder="Week Title" value={w.weekTitle} onChange={(e) => setWeekField(wi, "weekTitle", e.target.value)} />
                  <button type="button" className="btn-remove" onClick={() => removeWeek(wi)}>Remove Week</button>
                </div>

                <div className="ap-topics">
                  {w.topics.map((t, ti) => (
                    <div key={ti} className="ap-topic-row">
                      <input type="text" placeholder={`Topic ${ti + 1}`} value={t} onChange={(e) => setTopic(wi, ti, e.target.value)} />
                      <button type="button" className="btn-small" onClick={() => removeTopic(wi, ti)}>−</button>
                    </div>
                  ))}
                  <button type="button" className="btn-small" onClick={() => addTopic(wi)}>+ Add Topic</button>

                  <div className="ap-week-mini">
                    <label>Mini Project</label>
                    <input type="text" placeholder="Mini project title" value={w.miniProject} onChange={(e) => setWeekField(wi, "miniProject", e.target.value)} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {error && <div className="ap-error">{error}</div>}

          <div className="ap-actions">
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? "Saving..." : editId ? "Update Course" : "Add Course"}
            </button>
            <button type="button" className="btn-ghost" onClick={resetForm}>Reset</button>
          </div>
        </form>

        <hr />

        <h2 className="ap-subtitle">All Courses</h2>
        {loading ? (
          <p>Loading courses...</p>
        ) : (
          <div className="ap-list">
            {courses.length === 0 && <p>No courses found.</p>}
            {courses.map((c) => (
              <div key={c._id} className="ap-card">
                <div className="ap-card-left">
                  <img src={c.image && c.image.startsWith("http") ? c.image : `http://localhost:5000${c.image}`} alt={c.title} />
                </div>
                <div className="ap-card-body">
                  <h3>{c.title}</h3>
                  <p className="sm">{c.duration} • {c.popular ? "⭐ Popular" : ""}</p>
                  <p className="muted">{c.description}</p>
                </div>
                <div className="ap-card-actions">
                  <button className="btn-edit" onClick={() => startEdit(c)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(c._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
