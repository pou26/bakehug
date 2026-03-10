import ContactMessage from "../models/ContactMessage.js";

export const createContact = async (req, res) => {
  try {
    const { name, email, phone, message, preferredProduct } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email and message",
      });
    }

    const contact = await ContactMessage.create({
      name,
      email,
      phone,
      message,
      preferredProduct,
    });

    res.status(201).json({
      success: true,
      id: contact._id,
      message: "Thank you for reaching out!",
    });
  } catch (error) {
    console.error("Contact error:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
