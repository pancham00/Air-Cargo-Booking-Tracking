import { redis } from "../config/redis.js";

export const acquireLock = async (key) => {
  return redis.set(key, "locked", "NX", "EX", 5);
};

export const releaseLock = async (key) => {
  return redis.del(key);
};
