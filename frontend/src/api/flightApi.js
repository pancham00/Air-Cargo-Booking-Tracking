import axios from "axios";

const API = "http://localhost:5000/api";

export const searchFlights = async ({ origin, destination, date }) => {
  const res = await axios.get(`${API}/routes`, {
    params: { origin, destination, date },
  });
  return res.data;
};
