// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// ==================== COURSES ====================
export const getCourses = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/courses`);
    if (!response.ok) throw new Error("Failed to fetch courses");
    const data = await response.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error("Error fetching courses:", error);
    // Fallback to mock data if API fails
    return [
      {
        id: 'c1',
        title: 'Communication Skills Level 1',
        description: 'Improve spoken English and basic pronunciation.',
        duration: '4 Weeks',
      },
      {
        id: 'c2',
        title: 'Digital Literacy for Independence',
        description: 'Learn to use screen readers and basic computer operations.',
        duration: '6 Weeks',
      },
      {
        id: 'c3',
        title: 'Customer Support Training',
        description: 'Vocational training for BPO and customer service roles.',
        duration: '8 Weeks',
      }
    ];
  }
};

export const getCourseById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/courses/${id}`);
    if (!response.ok) throw new Error("Failed to fetch course");
    const data = await response.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error("Error fetching course:", error);
    return null;
  }
};

export const getCoursesByCategory = async (category) => {
  try {
    const response = await fetch(`${API_BASE_URL}/courses/category/${category}`);
    if (!response.ok) throw new Error("Failed to fetch courses by category");
    const data = await response.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error("Error fetching courses by category:", error);
    return [];
  }
};

export const createCourse = async (courseData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/courses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(courseData),
    });
    if (!response.ok) throw new Error("Failed to create course");
    const data = await response.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error("Error creating course:", error);
    return null;
  }
};

export const updateCourse = async (id, courseData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/courses/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(courseData),
    });
    if (!response.ok) throw new Error("Failed to update course");
    const data = await response.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error("Error updating course:", error);
    return null;
  }
};

export const deleteCourse = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/courses/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete course");
    const data = await response.json();
    return data.success;
  } catch (error) {
    console.error("Error deleting course:", error);
    return false;
  }
};

// ==================== EXPERT SESSIONS ====================
export const getExpertSessions = async () => {
  return [
    {
      id: 's1',
      expert: 'Dr. Anita Sharma',
      topic: 'Career Guidance and Skill Building',
      time: 'Today, 4:00 PM'
    }
  ];
};
