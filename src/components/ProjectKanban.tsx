"use client";

import { useMemo, useState } from "react";

import { CheckCircle2, Pencil, Plus, Trash2 } from "lucide-react";

import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { GlassCard } from "@/components/GlassCard";
import { Input } from "@/components/Input";
import { Modal } from "@/components/Modal";
import { Select } from "@/components/Select";
import { getProjectClient, getProjectTasks, useAppStore } from "@/lib/store";
import type { Project, ProjectStatus, ProjectTask } from "@/lib/types";

const columns: ProjectStatus[] = ["Backlog", "Active", "Review", "Completed"];

export function ProjectKanban() {
  const { state, actions } = useAppStore();
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [taskModalProjectId, setTaskModalProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: "",
    description: "",
    value: "0",
    dueDate: "",
    status: "Backlog" as ProjectStatus,
    clientId: state.clients[0]?.id ?? "",
  });
  const [taskForm, setTaskForm] = useState({
    title: "",
    assignee: state.profile.fullName,
    dueDate: "",
    status: "Todo" as ProjectTask["status"],
  });

  const grouped = useMemo(
    () =>
      columns.map((status) => ({
        status,
        projects: state.projects.filter((project) => project.status === status),
      })),
    [state.projects],
  );

  function openNewProject() {
    setEditingProject(null);
    setProjectForm({
      title: "",
      description: "",
      value: "0",
      dueDate: "",
      status: "Backlog",
      clientId: state.clients[0]?.id ?? "",
    });
    setProjectModalOpen(true);
  }

  function openEditProject(project: Project) {
    setEditingProject(project);
    setProjectForm({
      title: project.title,
      description: project.description,
      value: String(project.value),
      dueDate: project.dueDate,
      status: project.status,
      clientId: project.clientId,
    });
    setProjectModalOpen(true);
  }

  function submitProject() {
    const payload = {
      title: projectForm.title,
      description: projectForm.description,
      value: Number(projectForm.value),
      dueDate: projectForm.dueDate,
      status: projectForm.status,
      clientId: projectForm.clientId,
    };

    if (editingProject) {
      actions.editProject(editingProject.id, payload);
    } else {
      actions.addProject(payload);
    }
    setProjectModalOpen(false);
  }

  function submitTask() {
    if (!taskModalProjectId) {
      return;
    }
    actions.addTask({
      projectId: taskModalProjectId,
      title: taskForm.title,
      assignee: taskForm.assignee,
      dueDate: taskForm.dueDate,
      status: taskForm.status,
      completed: taskForm.status === "Done",
    });
    setTaskForm({
      title: "",
      assignee: state.profile.fullName,
      dueDate: "",
      status: "Todo",
    });
    setTaskModalProjectId(null);
  }

  return (
    <>
      <GlassCard
        actions={<Button icon={<Plus size={16} />} onClick={openNewProject}>New Project</Button>}
        subtitle="Move projects across the delivery pipeline and manage linked tasks."
        title="Project execution board"
      >
        {state.projects.length === 0 ? (
          <EmptyState
            description="Create a project from a won proposal or convert a job directly into delivery."
            href="/jobs"
            ctaLabel="Open Jobs"
            title="No projects yet"
          />
        ) : (
          <div className="kanban-board">
            {grouped.map((column) => (
              <div className="kanban-column" key={column.status}>
                <div className="kanban-column__header">
                  <h3>{column.status}</h3>
                  <Badge tone="neutral">{column.projects.length}</Badge>
                </div>
                <div className="kanban-column__body">
                  {column.projects.map((project) => {
                    const client = getProjectClient(project, state.clients);
                    const tasks = getProjectTasks(project.id, state.tasks);
                    return (
                      <div className="kanban-card" key={project.id}>
                        <div className="kanban-card__top">
                          <div>
                            <h4>{project.title}</h4>
                            <p>{client?.company ?? "Unlinked client"}</p>
                          </div>
                          <Badge tone="cyan">₹{project.value.toLocaleString("en-IN")}</Badge>
                        </div>
                        <p>{project.description}</p>
                        <div className="task-list">
                          {tasks.map((task) => (
                            <button
                              className={`task-chip${task.completed ? " is-complete" : ""}`}
                              key={task.id}
                              onClick={() => actions.toggleTaskComplete(task.id)}
                              type="button"
                            >
                              <CheckCircle2 size={14} />
                              <span>{task.title}</span>
                            </button>
                          ))}
                        </div>
                        <div className="entity-card__actions">
                          {columns.map((status) =>
                            status !== project.status ? (
                              <Button key={status} onClick={() => actions.updateStatuses("project", project.id, status)} variant="ghost">
                                Move to {status}
                              </Button>
                            ) : null,
                          )}
                          <Button icon={<Plus size={16} />} onClick={() => setTaskModalProjectId(project.id)} variant="secondary">
                            Add Task
                          </Button>
                          <Button icon={<Pencil size={16} />} onClick={() => openEditProject(project)} variant="ghost">
                            Edit
                          </Button>
                          <Button icon={<Trash2 size={16} />} onClick={() => actions.deleteProject(project.id)} variant="danger">
                            Delete
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      <Modal
        description="Create or update a client project."
        onClose={() => setProjectModalOpen(false)}
        open={projectModalOpen}
        title={editingProject ? "Edit project" : "New project"}
      >
        <div className="form-grid">
          <Input label="Project title" onChange={(event) => setProjectForm((current) => ({ ...current, title: event.target.value }))} value={projectForm.title} />
          <Input label="Description" onChange={(event) => setProjectForm((current) => ({ ...current, description: event.target.value }))} textarea value={projectForm.description} />
          <Input label="Value" onChange={(event) => setProjectForm((current) => ({ ...current, value: event.target.value }))} type="number" value={projectForm.value} />
          <Input label="Due date" onChange={(event) => setProjectForm((current) => ({ ...current, dueDate: event.target.value }))} type="date" value={projectForm.dueDate} />
          <Select
            label="Status"
            onChange={(event) => setProjectForm((current) => ({ ...current, status: event.target.value as ProjectStatus }))}
            options={columns.map((status) => ({ label: status, value: status }))}
            value={projectForm.status}
          />
          <Select
            label="Client"
            onChange={(event) => setProjectForm((current) => ({ ...current, clientId: event.target.value }))}
            options={state.clients.map((client) => ({ label: client.company, value: client.id }))}
            value={projectForm.clientId}
          />
        </div>
        <div className="modal__footer">
          <Button onClick={submitProject}>{editingProject ? "Save Project" : "Create Project"}</Button>
        </div>
      </Modal>

      <Modal
        description="Add a delivery task to the selected project."
        onClose={() => setTaskModalProjectId(null)}
        open={Boolean(taskModalProjectId)}
        title="New task"
      >
        <div className="form-grid">
          <Input label="Task title" onChange={(event) => setTaskForm((current) => ({ ...current, title: event.target.value }))} value={taskForm.title} />
          <Input label="Assignee" onChange={(event) => setTaskForm((current) => ({ ...current, assignee: event.target.value }))} value={taskForm.assignee} />
          <Input label="Due date" onChange={(event) => setTaskForm((current) => ({ ...current, dueDate: event.target.value }))} type="date" value={taskForm.dueDate} />
          <Select
            label="Status"
            onChange={(event) => setTaskForm((current) => ({ ...current, status: event.target.value as ProjectTask["status"] }))}
            options={[
              { label: "Todo", value: "Todo" },
              { label: "In Progress", value: "In Progress" },
              { label: "Done", value: "Done" },
            ]}
            value={taskForm.status}
          />
        </div>
        <div className="modal__footer">
          <Button onClick={submitTask}>Add Task</Button>
        </div>
      </Modal>
    </>
  );
}
