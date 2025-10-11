import React, { useState, useRef, useEffect, useContext } from "react";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";
import Quill from "quill";
import "quill/dist/quill.snow.css";

const AddCourse = () => {
  const editorRef = useRef(null);
  const quillRef = useRef(null);
  const { backendUrl, getToken } = useContext(AppContext);

  const [courseTitle, setCourseTitle] = useState("");
  const [coursePrice, setCoursePrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: "Write your project description here...",
      });
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return toast.error("Please select a project thumbnail!");

    const courseData = {
      courseTitle,
      courseDescription: quillRef.current.root.innerHTML,
      coursePrice: Number(coursePrice),
      discount: Number(discount),
    };

    const formData = new FormData();
    formData.append("courseData", JSON.stringify(courseData));
    formData.append("image", image);

    try {
      const token = await getToken();
      const { data } = await axios.post(`${backendUrl}/api/educator/add-course`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.success) {
        toast.success(data.message);
        setCourseTitle("");
        setCoursePrice("");
        setDiscount("");
        setImage(null);
        quillRef.current.root.innerHTML = "";
      } else toast.error(data.message);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-start pt-10 pb-20 bg-gradient-to-tr from-orange-50 via-white to-amber-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 w-[90%] md:w-[600px] transition-all duration-500 hover:shadow-2xl"
      >
        <h1 className="text-2xl font-semibold text-center text-orange-600 mb-6 animate-fade-in">
          Add New Project
        </h1>

        <div className="flex flex-col gap-2 mb-4">
          <label className="font-medium text-gray-600">Project Title</label>
          <input
            type="text"
            placeholder="Enter your project title"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none transition-all"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col gap-2 mb-4">
          <label className="font-medium text-gray-600">Project Description</label>
          <div ref={editorRef} className="border border-gray-300 rounded-lg min-h-[120px]" />
        </div>

        <div className="flex justify-between gap-4 mb-4">
          <div className="flex flex-col gap-2 w-1/2">
            <label className="font-medium text-gray-600">Project Price</label>
            <input
              type="number"
              placeholder="0"
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none transition-all"
              value={coursePrice}
              onChange={(e) => setCoursePrice(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2 w-1/2">
            <label className="font-medium text-gray-600">Discount (%)</label>
            <input
              type="number"
              placeholder="0"
              min="0"
              max="100"
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none transition-all"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 mb-6">
          <label className="font-medium text-gray-600">Thumbnail</label>
          <label className="flex items-center justify-center gap-3 border-2 border-dashed border-gray-300 rounded-lg py-6 cursor-pointer hover:bg-orange-50 transition-all">
            <img src={assets.file_upload_icon} alt="upload" className="w-6 h-6" />
            <span className="text-gray-500">Click to upload</span>
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>
          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="preview"
              className="w-32 rounded-lg mt-3 mx-auto shadow-md"
            />
          )}
        </div>

        <button
          type="submit"
          className="bg-orange-500 text-white font-medium py-2 px-6 rounded-lg w-full hover:bg-orange-600 transition-transform duration-300 hover:scale-[1.02]"
        >
          Add Project
        </button>
      </form>
    </div>
  );
};

export default AddCourse;
