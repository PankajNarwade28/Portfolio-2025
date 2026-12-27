import { createElement, useEffect, useRef, useState } from "react";
import {
  Trash2,
  Plus,
  Save,
  X,
  Sparkles,
  Code,
  Award,
  Edit2,
  ChevronDown,
} from "lucide-react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import axios from "axios";
import Loading from "../LoadingEmpty/MyLoading";
import Empty from "../LoadingEmpty/MyEmpty";
import { toast } from "sonner";
import {
  getSkillCategoryIcon,
  getSkillCategoryIconName,
  getSkillCategoryIconOption,
  skillCategoryIconOptions,
} from "../../../../util/skillCategoryIcons";
const API_BASE = process.env.REACT_APP_API_URL;

const CategoryIconPicker = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef(null);
  const triggerRef = useRef(null);
  const selectedOption =
    skillCategoryIconOptions.find((option) => option.name === value) ||
    skillCategoryIconOptions[0];
  const SelectedIcon = selectedOption.Icon;

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsideClick = (event) => {
      if (!pickerRef.current?.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () =>
      document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [isOpen]);

  return (
    <div
      ref={pickerRef}
      className="relative flex-1"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setIsOpen(false);
          triggerRef.current?.focus();
          event.stopPropagation();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={`Category icon: ${selectedOption.label}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="w-full min-w-0 flex items-center gap-3 bg-[#111831] border border-gray-600/30 rounded-lg px-3 py-3 text-white text-left focus:outline-none focus:border-cyan-500"
      >
        <SelectedIcon
          size={20}
          className="shrink-0 text-cyan-300"
          aria-hidden="true"
        />
        <span className="truncate">{selectedOption.shortName}</span>
        <span className="ml-auto text-xs text-gray-400">
          {selectedOption.name}
        </span>
        <ChevronDown size={16} className="shrink-0 text-gray-400" />
      </button>
      {isOpen && (
        <div className="absolute left-0 top-full z-[70] mt-2 grid max-h-64 w-full grid-cols-2 gap-1.5 overflow-y-auto rounded-xl border border-cyan-500/30 bg-[#111831] p-2 shadow-2xl sm:grid-cols-3">
          {skillCategoryIconOptions.map((option) => {
            const Icon = option.Icon;
            return (
              <button
                key={option.name}
                type="button"
                title={option.label}
                aria-label={`${option.label} (${option.name})`}
                aria-pressed={option.name === value}
                onClick={() => {
                  onChange(option.name);
                  setIsOpen(false);
                  triggerRef.current?.focus();
                }}
                className={`flex min-w-0 items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors hover:bg-cyan-500/15 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                  option.name === value
                    ? "bg-cyan-500/20 text-cyan-200"
                    : "text-gray-200"
                }`}
              >
                <Icon size={17} className="shrink-0 text-cyan-300" />
                <span className="min-w-0">
                  <span className="block truncate text-xs">
                    {option.shortName}
                  </span>
                  <span className="block truncate text-[10px] text-gray-400">
                    {option.name}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

const ManageSkills = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // State for Category Form
  const [newCategory, setNewCategory] = useState("");
  const [newCategoryIcon, setNewCategoryIcon] = useState("CodeXml");
  const [editingModal, setEditingModal] = useState(null);
  const [categoryToEdit, setCategoryToEdit] = useState(null); // Stores {id, title, icon_url}

  // State for Skill Form
  const [newSkill, setNewSkill] = useState({
    skill_name: "",
    emoji: "",
    print_statement: "",
    order_index: 1,
    category_id: "",
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/api/categories`);
      // Ensure skills are sorted by order_index when they arrive
      const sortedData = (res.data || []).map((cat) => ({
        ...cat,
        skill_items:
          cat.skill_items?.sort((a, b) => a.order_index - b.order_index) || [],
      }));
      setData(sortedData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- REORDER LOGIC ---
  const onDragEnd = async (result, categoryId) => {
    setLoading(true);
    if (!result.destination) return;

    const categoryIndex = data.findIndex((cat) => cat.id === categoryId);
    const newItems = Array.from(data[categoryIndex].skill_items);

    const [reorderedItem] = newItems.splice(result.source.index, 1);
    newItems.splice(result.destination.index, 0, reorderedItem);

    const updatedItems = newItems.map((item, index) => ({
      id: item.id,
      order_index: index + 1,
      category_id: item.category_id, // 👈 REQUIRED
    }));
    // Optimistic UI Update
    const newData = [...data];
    newData[categoryIndex].skill_items = newItems;
    setData(newData);

    console.log("Reorder API response:", newData);

    try {
      const response = await axios.put(`${API_BASE}/api/skills/reorder`, {
        items: updatedItems,
      });
      console.log("Sending items:", updatedItems);
      console.log("Response:", response.data);
      // SAFETY CHECK: Ensure response and response.data exist
      if (response?.data?.success) {
        console.log("Reorder saved!");
      }
    } catch (err) {
      // This catches the 403 or 500 errors gracefully
      console.error("Failed to save order:", err.response?.data || err.message);
      fetchData(); // Rollback UI
    } finally {
      setLoading(false);
    }
  };

  // --- API ACTIONS ---
  const addCategory = async () => {
    if (!newCategory.trim()) return alert("Enter a category title");
    try {
      await axios.post(`${API_BASE}/api/categories`, {
        title: newCategory,
        icon_url: newCategoryIcon,
        order_index: data.length + 1,
      });
      setNewCategory("");
      setNewCategoryIcon("CodeXml");
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const addSkill = async () => {
    setLoading(true);
    if (!newSkill.skill_name.trim() || !newSkill.category_id)
      return alert("Required fields missing");
    try {
      await axios.post(`${API_BASE}/api/skills`, newSkill);
      setNewSkill({
        skill_name: "",
        percentage: "",
        emoji: "",
        print_statement: "",
        order_index: 1,
        category_id: "",
      });
      fetchData();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (id) => {
    setLoading(true);
    // 1. Prompt the user for the admin DOB
    const dobInput = window.prompt(
      "Enter Admin DOB (DDMMYYYY) to confirm deletion:",
    );

    // 2. If the user clicks "Cancel" or leaves it blank, abort
    if (dobInput === null || dobInput.trim() === "") {
      setLoading(false);
      return;
    }

    // 3. Verify the DOB
    if (dobInput !== "28102003") {
      setLoading(false);
      toast("Incorrect Admin DOB. Deletion cancelled.");
      return;
    }
    await axios.delete(`${API_BASE}/api/categories/${id}`);
    fetchData();
    setLoading(false);
  };

  const deleteSkill = async (id) => {
    setLoading(true);
    // 1. Prompt the user for the admin DOB
    const dobInput = window.prompt(
      "Enter Admin DOB (DDMMYYYY) to confirm deletion:",
    );

    // 2. If the user clicks "Cancel" or leaves it blank, abort
    if (dobInput === null || dobInput.trim() === "") {
      setLoading(false);
      return;
    }

    // 3. Verify the DOB
    if (dobInput !== "28102003") {
      setLoading(false);
      toast("Incorrect Admin DOB. Deletion cancelled.");
      return;
    }
    await axios.delete(`${API_BASE}/api/skills/${id}`);
    fetchData();
    setLoading(false);
  };

  // --- NEW: EDIT SKILL LOGIC ---
  const updateSkill = async () => {
    // if (!editingModal.skill_name.trim() || !editingModal.category_id) {
    //   return alert("Required fields missing");
    // }
    setLoading(true);
    try {
      await axios.put(
        `${API_BASE}/api/skills/${editingModal.id}`,
        editingModal,
      );
      setEditingModal(null); // Close modal
      fetchData(); // Refresh list
      toast.success("Skill updated successfully!");
    } catch (err) {
      console.error("Failed to update skill:", err);
      toast.error("Failed to update skill");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateCategory = async () => {
    if (!categoryToEdit.title.trim()) return toast.error("Title is required");

    setLoading(true);
    try {
      await axios.put(`${API_BASE}/api/categories/${categoryToEdit.id}`, {
        title: categoryToEdit.title,
        icon_url: categoryToEdit.icon_url,
      });

      toast.success("Category updated!");
      setCategoryToEdit(null);
      fetchData();
    } catch (err) {
      console.error(err);
      toast.error("Update failed");
    } finally {
      setLoading(false);
    }
  };
  if (loading) {
    return <Loading message="Updating Skill Data..." />;
  }

  if (!data.length) {
    return <Empty message="No skill data found. Please add your skills." />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0a0e27] text-gray-100 p-6">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Skills Management
          </h1>
          <a
            href="https://emojidb.org/backend-emojis"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-cyan-500 rounded-lg"
          >
            <Sparkles size={18} /> Get Emojis
          </a>
        </div>

        {/* Forms Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Add Category Card */}
          <div className="bg-cyan-900/20 border border-cyan-500/20 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
              <Award size={20} /> Add Category
            </h2>
            <input
              type="text"
              placeholder="Title"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full bg-white/5 border border-gray-600/30 rounded-lg px-4 py-3 mb-4"
            />
            <label className="text-sm text-gray-300 mb-2 block">
              Category Icon
            </label>
            <div className="mb-4">
              <CategoryIconPicker
                value={newCategoryIcon}
                onChange={setNewCategoryIcon}
              />
            </div>
            <div className="flex justify-end">
              <button
                onClick={addCategory}
                className="bg-cyan-500 px-6 py-2 rounded-lg flex items-center gap-2"
              >
                <Plus size={18} />
                Add
              </button>
            </div>
          </div>

          {/* Add Skill Card */}
          <div className="bg-purple-900/20 border border-purple-500/20 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-purple-400 mb-4 flex items-center gap-2">
              <Code size={20} /> Add Skill
            </h2>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <input
                placeholder="Name"
                value={newSkill.skill_name}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, skill_name: e.target.value })
                }
                className="bg-white/5 border border-gray-600/30 rounded-lg px-3 py-2"
              />
              <input
                placeholder="Percentage"
                value={newSkill.percentage}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, percentage: e.target.value })
                }
                className="bg-white/5 border border-gray-600/30 rounded-lg px-3 py-2"
              />
              <input
                placeholder="Emoji"
                value={newSkill.emoji}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, emoji: e.target.value })
                }
                className="bg-white/5 border border-gray-600/30 rounded-lg px-3 py-2"
              />
              <select
                value={newSkill.category_id}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, category_id: e.target.value })
                }
                className="bg-[#1a1f3a] border border-gray-600/30 rounded-lg px-3 py-2"
              >
                <option value="">Select Category</option>
                {data.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.title}
                  </option>
                ))}
              </select>
              <textarea
                placeholder="Print Statement"
                value={newSkill.print_statement || ""}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, print_statement: e.target.value })
                }
                className="col-span-2 bg-white/5 border border-gray-600/30 rounded-lg px-3 py-2"
              ></textarea>
            </div>
            <button
              onClick={addSkill}
              className="w-full bg-purple-500 py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <Save size={18} /> Save Skill
            </button>
          </div>
        </div>

        {/* Display List */}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="space-y-6">
            {data.map((cat) => (
              <div
                key={cat.id}
                className="bg-white/5 border border-gray-700/30 rounded-2xl p-6"
              >
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-4">
                    {createElement(
                      getSkillCategoryIcon(cat.icon_url, cat.title),
                      {
                        size: 36,
                        className: "shrink-0 text-cyan-300",
                        "aria-hidden": true,
                      },
                    )}
                    <div className="min-w-0">
                      <h2 className="text-2xl font-bold">{cat.title}</h2>
                      <span className="text-xs text-cyan-200/70">
                        {
                          getSkillCategoryIconOption(cat.icon_url, cat.title)
                            .shortName
                        }
                      </span>
                    </div>
                  </div>
                  <div>
                    {/* Change this in your category map */}
                    <button
                      onClick={() =>
                        setCategoryToEdit({
                          ...cat,
                          icon_url: getSkillCategoryIconName(
                            cat.icon_url,
                            cat.title,
                          ),
                        })
                      }
                      className="text-cyan-400 hover:text-cyan-300 p-2 transition-colors"
                    >
                      <Edit2 size={20} />
                    </button>
                    <button
                      onClick={() => deleteCategory(cat.id)}
                      className="text-red-400 p-2"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
                <DragDropContext onDragEnd={(res) => onDragEnd(res, cat.id)}>
                  <Droppable droppableId={String(cat.id)}>
                    {(provided) => (
                      <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className="space-y-3"
                      >
                        {cat.skill_items?.map((skill, index) => (
                          <Draggable
                            key={skill.id}
                            draggableId={String(skill.id)}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps} // container stays draggable
                                className={`flex items-center justify-between p-4 bg-white/5 border rounded-xl transition-colors ${
                                  snapshot.isDragging
                                    ? "border-cyan-500 bg-cyan-500/10"
                                    : "border-gray-700/20"
                                }`}
                              >
                                <div className="flex items-center gap-4">
                                  <div className="text-2xl">
                                    {skill.emoji || "💡"}
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <span className="font-semibold">
                                        {skill.skill_name}
                                      </span>
                                      <span className="text-xs text-cyan-400">
                                        {skill.percentage}
                                      </span>
                                    </div>
                                    <code className="text-[10px] text-green-400">
                                      {skill.print_statement}
                                    </code>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 ">
                                  {/* Drag handle (four dots) */}
                                  <span
                                    {...provided.dragHandleProps}
                                    className="cursor-grab text-gray-400 hover:text-white transition-colors p-1"
                                    title="Drag to reorder"
                                  >
                                    ⋮⋮
                                  </span>
                                  {/* Edit button for skill */}
                                  <button
                                    onClick={() => setEditingModal(skill)}
                                    className="text-gray-400 hover:text-cyan-400 transition-colors p-1"
                                    title="Edit skill"
                                  >
                                    <Edit2 size={16} />
                                  </button>
                                  <button
                                    onClick={() => deleteSkill(skill.id)}
                                    className="text-gray-500 hover:text-red-400"
                                  >
                                    <X size={18} />
                                  </button>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </DragDropContext>
              </div>
            ))}
          </div>
        )}

        {/* --- EDIT MODAL OVERLAY --- */}
        {editingModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="admin-modal-panel w-full max-w-md rounded-2xl border border-cyan-500/30 bg-[#1a1f3a] p-6 shadow-2xl">
              <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-2">
                <Edit2 size={20} /> Edit Skill
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">
                    Skill Name
                  </label>
                  <input
                    placeholder="Name"
                    value={editingModal.skill_name}
                    onChange={(e) =>
                      setEditingModal({
                        ...editingModal,
                        skill_name: e.target.value,
                      })
                    }
                    className="w-full bg-white/5 border border-gray-600/30 rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500 text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">
                    Percentage / Proficiency
                  </label>
                  <input
                    placeholder="Percentage"
                    value={editingModal.percentage || ""}
                    onChange={(e) =>
                      setEditingModal({
                        ...editingModal,
                        percentage: e.target.value,
                      })
                    }
                    className="w-full bg-white/5 border border-gray-600/30 rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500 text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">
                    Emoji
                  </label>
                  <input
                    placeholder="Emoji"
                    value={editingModal.emoji || ""}
                    onChange={(e) =>
                      setEditingModal({
                        ...editingModal,
                        emoji: e.target.value,
                      })
                    }
                    className="w-full bg-white/5 border border-gray-600/30 rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500 text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">
                    Print Statement (Optional)
                  </label>
                  <textarea
                    placeholder="Print Statement"
                    value={editingModal.print_statement || ""}
                    onChange={(e) =>
                      setEditingModal({
                        ...editingModal,
                        print_statement: e.target.value,
                      })
                    }
                    className="w-full bg-white/5 border border-gray-600/30 rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500 text-white min-h-[80px]"
                  ></textarea>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => setEditingModal(null)}
                  className="flex-1 bg-white/5 hover:bg-white/10 border border-gray-600/30 py-3 rounded-lg text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={updateSkill}
                  className="flex-1 bg-cyan-500 hover:bg-cyan-600 py-3 rounded-lg text-white font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Save size={18} /> Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- EDIT CATEGORY MODAL --- */}
        {categoryToEdit && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-[60] p-4">
            <div className="admin-modal-panel w-full max-w-md rounded-3xl border border-cyan-500/40 bg-[#1a1f3a] p-8 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
                  <Award size={24} /> Edit Category
                </h2>
                <button
                  onClick={() => setCategoryToEdit(null)}
                  className="text-gray-400 hover:text-white"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6">
                {/* Title Input */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">
                    Category Title
                  </label>
                  <input
                    type="text"
                    value={categoryToEdit.title}
                    onChange={(e) =>
                      setCategoryToEdit({
                        ...categoryToEdit,
                        title: e.target.value,
                      })
                    }
                    className="w-full bg-white/5 border border-gray-600/30 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 text-white"
                  />
                </div>

                {/* Category Icon */}
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">
                    Category Icon
                  </label>
                  <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-gray-600/20">
                    <CategoryIconPicker
                      value={categoryToEdit.icon_url}
                      onChange={(iconName) =>
                        setCategoryToEdit({
                          ...categoryToEdit,
                          icon_url: iconName,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-10">
                <button
                  onClick={() => setCategoryToEdit(null)}
                  className="flex-1 bg-gray-800 hover:bg-gray-700 py-3 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateCategory}
                  className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20"
                >
                  <Save size={20} /> Update
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageSkills;
