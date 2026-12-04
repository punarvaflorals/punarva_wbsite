import { handleAdminRequest } from "../lib/adminServer.js";

export default async function handler(req, res) {
  return handleAdminRequest(req, res);
}
