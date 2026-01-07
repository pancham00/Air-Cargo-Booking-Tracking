import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getBookingByRef = (refId) =>
  API.get(`/bookings/${refId}`);

export const createBooking = (data) =>
  API.post("/bookings", data);

export const departBooking = (refId, data) =>
  API.patch(`/bookings/${refId}/depart`, data);

export const arriveBooking = (refId, data) =>
  API.patch(`/bookings/${refId}/arrive`, data);

export const cancelBooking = (refId) =>
  API.patch(`/bookings/${refId}/cancel`);


export const trackBooking = (refId) =>
  API.get(`/bookings/${refId}`);


