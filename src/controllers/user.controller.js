import {
  createUserService,
  getUsersService,
} from "../services/user.service.js";

import asyncHandler from "../utils/asyncHandler.js";

export const createUser = asyncHandler(async (req, res) => {
  const user = await createUserService(req.body);
  res.status(201).json(user);
});

export const getUsers = asyncHandler(async (req, res) => {
  const users = await getUsersService();
  res.json(users);
});