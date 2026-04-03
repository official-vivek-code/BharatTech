import Course from "../models/course.model.js";

// Get all courses
export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json({
      success: true,
      data: courses,
      message: "Courses fetched successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching courses",
      error: error.message,
    });
  }
};

// Get course by ID
export const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      data: course,
      message: "Course fetched successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching course",
      error: error.message,
    });
  }
};

// Create a new course
export const createCourse = async (req, res) => {
  try {
    const { title, description, duration, level, instructor, price, category, students, rating, image } = req.body;

    // Validation
    if (!title || !description || !duration) {
      return res.status(400).json({
        success: false,
        message: "Title, description, and duration are required",
      });
    }

    const newCourse = await Course.create({
      title,
      description,
      duration,
      level: level || "Beginner",
      instructor: instructor || "BharatTech Team",
      price: price || 0,
      category: category || "Other",
      students: students || 0,
      rating: rating || 0,
      image: image || null,
    });

    res.status(201).json({
      success: true,
      data: newCourse,
      message: "Course created successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating course",
      error: error.message,
    });
  }
};

// Update course
export const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, duration, level, instructor, price, category, students, rating, image } = req.body;

    const course = await Course.findByIdAndUpdate(
      id,
      {
        title,
        description,
        duration,
        level,
        instructor,
        price,
        category,
        students,
        rating,
        image,
      },
      { new: true, runValidators: true }
    );

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      data: course,
      message: "Course updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating course",
      error: error.message,
    });
  }
};

// Delete course
export const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findByIdAndDelete(id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      data: course,
      message: "Course deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting course",
      error: error.message,
    });
  }
};

// Get courses by category
export const getCoursesByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const courses = await Course.find({ category });

    res.status(200).json({
      success: true,
      data: courses,
      message: `Courses in ${category} category fetched successfully`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching courses by category",
      error: error.message,
    });
  }
};
