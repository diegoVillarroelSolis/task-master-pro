const prisma = require("../lib/prisma");

const ALLOWED_STATUS = ["pending", "completed"];

function sendSuccess(res, statusCode, message, data = null) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}

function sendError(res, statusCode, message, errors = null) {
  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
}

function validateTaskPayload(payload, isUpdate = false) {
  const errors = [];
  const normalized = {};

  if (!isUpdate || Object.prototype.hasOwnProperty.call(payload, "title")) {
    if (typeof payload.title !== "string" || payload.title.trim().length === 0) {
      errors.push("title is required and must be a non-empty string");
    } else {
      normalized.title = payload.title.trim();
    }
  }

  if (Object.prototype.hasOwnProperty.call(payload, "description")) {
    if (
      payload.description !== null &&
      typeof payload.description !== "string"
    ) {
      errors.push("description must be a string or null");
    } else {
      normalized.description =
        typeof payload.description === "string"
          ? payload.description.trim()
          : null;
    }
  }

  if (!isUpdate || Object.prototype.hasOwnProperty.call(payload, "status")) {
    if (typeof payload.status !== "string") {
      errors.push("status must be either 'pending' or 'completed'");
    } else {
      const status = payload.status.toLowerCase();
      if (!ALLOWED_STATUS.includes(status)) {
        errors.push("status must be either 'pending' or 'completed'");
      } else {
        normalized.status = status.toUpperCase();
      }
    }
  }

  return { errors, normalized };
}

function parseTaskId(rawId) {
  const id = Number.parseInt(rawId, 10);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

function serializeTask(task) {
  return {
    ...task,
    status: task.status.toLowerCase(),
  };
}

async function getTasks(req, res) {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: "desc" },
    });

    return sendSuccess(
      res,
      200,
      "Tasks fetched successfully",
      tasks.map(serializeTask)
    );
  } catch (error) {
    return sendError(res, 500, "Failed to fetch tasks");
  }
}

async function createTask(req, res) {
  const { errors, normalized } = validateTaskPayload(req.body);
  if (errors.length > 0) {
    return sendError(res, 400, "Validation failed", errors);
  }

  try {
    const task = await prisma.task.create({
      data: {
        title: normalized.title,
        description: normalized.description ?? null,
        status: normalized.status ?? "PENDING",
      },
    });

    return sendSuccess(res, 201, "Task created successfully", serializeTask(task));
  } catch (error) {
    return sendError(res, 500, "Failed to create task");
  }
}

async function updateTask(req, res) {
  const id = parseTaskId(req.params.id);
  if (!id) {
    return sendError(res, 400, "Invalid task id");
  }

  const { errors, normalized } = validateTaskPayload(req.body, true);
  if (errors.length > 0) {
    return sendError(res, 400, "Validation failed", errors);
  }

  if (Object.keys(normalized).length === 0) {
    return sendError(res, 400, "At least one field is required for update");
  }

  try {
    const task = await prisma.task.update({
      where: { id },
      data: normalized,
    });

    return sendSuccess(res, 200, "Task updated successfully", serializeTask(task));
  } catch (error) {
    if (error && error.code === "P2025") {
      return sendError(res, 404, "Task not found");
    }
    return sendError(res, 500, "Failed to update task");
  }
}

async function deleteTask(req, res) {
  const id = parseTaskId(req.params.id);
  if (!id) {
    return sendError(res, 400, "Invalid task id");
  }

  try {
    await prisma.task.delete({
      where: { id },
    });

    return sendSuccess(res, 200, "Task deleted successfully");
  } catch (error) {
    if (error && error.code === "P2025") {
      return sendError(res, 404, "Task not found");
    }
    return sendError(res, 500, "Failed to delete task");
  }
}

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
