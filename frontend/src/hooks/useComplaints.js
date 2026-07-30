import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createComplaintRequest,
  fetchAssignedComplaintsRequest,
  fetchMyComplaintsRequest,
  updateComplaintStatusRequest,
} from "../services/complaintService";

export function useComplaints() {
  const [myComplaints, setMyComplaints] = useState([]);
  const [assignedComplaints, setAssignedComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadMyComplaints = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchMyComplaintsRequest();
      setMyComplaints(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load complaints");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadAssignedComplaints = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchAssignedComplaintsRequest();
      setAssignedComplaints(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load assigned complaints");
    } finally {
      setLoading(false);
    }
  }, []);

  const submitComplaint = useCallback(async (formData) => {
    const response = await createComplaintRequest(formData);
    setMyComplaints((current) => [response.data.data, ...current]);
    return response.data.data;
  }, []);

  const updateStatus = useCallback(async (complaintId, status) => {
    const response = await updateComplaintStatusRequest(complaintId, status);
    setAssignedComplaints((current) =>
      current.map((complaint) =>
        complaint._id === complaintId ? response.data.data : complaint
      )
    );
    return response.data.data;
  }, []);

  return {
    myComplaints,
    assignedComplaints,
    loading,
    error,
    loadMyComplaints,
    loadAssignedComplaints,
    submitComplaint,
    updateStatus,
  };
}