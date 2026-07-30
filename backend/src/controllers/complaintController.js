import fs from 'node:fs/promises';

import Complaint from '../models/Complaint.js';
import { classifyComplaint } from '../services/geminiService.js';

export const createComplaint = async (req, res) => {
  try {
    const { title, description, location } = req.body;
    const imageFile = req.file;

    if (!title || !description || !location || !imageFile) {
      return res.status(400).json({
        success: false,
        message: 'Title, description, location, and image are required',
      });
    }

    const imageBuffer = await fs.readFile(imageFile.path);
    const imageBase64 = `data:${imageFile.mimetype};base64,${imageBuffer.toString('base64')}`;

    const aiResult = await classifyComplaint(imageBase64, description);

    const complaint = await Complaint.create({
      title,
      description,
      image: `/uploads/${imageFile.filename}`,
      location,
      category: aiResult.category,
      priority: aiResult.priority,
      status: 'pending',
      reportedBy: req.user.id,
      assignedTo: null,
      aiSummary: aiResult.summary,
    });

    return res.status(201).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }

    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to create complaint',
    });
  }
};