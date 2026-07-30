import api from "../api/axios";

export const createComplaintRequest = (formData) => {
  return api.post("/api/complaints", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const fetchMyComplaintsRequest = () => {
  return api.get("/api/complaints/mine");
};

export const fetchAssignedComplaintsRequest = () => {
  return api.get("/api/complaints/assigned");
};

export const updateComplaintStatusRequest = (complaintId, status) => {
  return api.patch(`/api/complaints/${complaintId}/status`, { status });
};