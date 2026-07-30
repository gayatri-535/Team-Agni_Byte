import fs from 'node:fs/promises';

import Complaint from '../models/Complaint.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import { classifyComplaint } from '../services/geminiService.js';
import { io } from '../sockets/socketManager.js';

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

    const admin = await User.findOne({ role: 'admin', department: aiResult.category });

    if (!admin) {
      console.warn(`No admin found for complaint category: ${aiResult.category}`);
    }

    const complaint = await Complaint.create({
      title,
      description,
      image: `/uploads/${imageFile.filename}`,
      location,
      category: aiResult.category,
      priority: aiResult.priority,
      status: 'pending',
      reportedBy: req.user.id,
      assignedTo: admin?._id || null,
      aiSummary: aiResult.summary,
    });

    if (admin) {
      const message = `A new complaint was assigned to you: ${title}`;

      await Notification.create({
        receiver: admin._id,
        complaintId: complaint._id,
        message,
      });

      io?.to(admin._id.toString()).emit('newComplaint', {
        complaintId: complaint._id,
        title: complaint.title,
        category: complaint.category,
        priority: complaint.priority,
        location: complaint.location,
      });
    }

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

export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ reportedBy: req.user.id })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: complaints,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch complaints',
    });
  }
};

export const getAssignedComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ assignedTo: req.user.id }).sort({ createdAt: -1 });

    const priorityOrder = { high: 0, medium: 1, low: 2 };
    complaints.sort((left, right) => {
      const priorityDiff = priorityOrder[left.priority] - priorityOrder[right.priority];
      if (priorityDiff !== 0) {
        return priorityDiff;
      }

      return new Date(right.createdAt) - new Date(left.createdAt);
    });

    return res.status(200).json({
      success: true,
      data: complaints,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch assigned complaints',
    });
  }
};

export const updateComplaintStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pending', 'in-progress', 'resolved'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value',
      });
    }

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    if (!complaint.assignedTo || complaint.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You are not assigned to this complaint',
      });
    }

    complaint.status = status;
    await complaint.save();

    return res.status(200).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to update complaint status',
    });
  }
};