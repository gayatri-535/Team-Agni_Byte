import api from "../api/axios";

export const fetchNotificationsRequest = () => {
  return api.get("/api/notifications");
};