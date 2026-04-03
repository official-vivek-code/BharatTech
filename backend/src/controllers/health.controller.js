export const checkHealth = (req, res) => {
  res.status(200).json({
    status: "success",
    message: "🚀 Voko Backend API is running smoothly!"
  });
};
