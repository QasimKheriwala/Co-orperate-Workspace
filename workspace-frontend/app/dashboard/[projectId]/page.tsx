'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api';
import {
  DragDropContext,
  Droppable,
  Draggable,
} from '@hello-pangea/dnd';

import TaskModal from '@/components/TaskModal';

export default function Board() {
  const params = useParams();
  const projectId = params.projectId as string;

  const [tasks, setTasks] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    load();
    loadUsers();
  }, []);

  async function load() {
    const data = await api(`/tasks/${projectId}`);
    setTasks(data);
  }

  async function loadUsers() {
    const data = await api('/users');
    setUsers(data);
  }

  async function createTask(title: string, assigneeId: string) {
    await api('/tasks', {
      method: 'POST',
      body: JSON.stringify({ title, projectId, assigneeId }),
    });

    setShowModal(false);
    load();
  }

  async function move(id: string, status: string) {
    await api(`/tasks/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });

    load();
  }

  function onDragEnd(result: any) {
    if (!result.destination) return;

    move(result.draggableId, result.destination.droppableId);
  }

  const groups: any = {
    todo: tasks.filter((t) => t.status === 'todo'),
    doing: tasks.filter((t) => t.status === 'doing'),
    done: tasks.filter((t) => t.status === 'done'),
  };

  function getUserName(id: string) {
    const user = users.find((u) => u.id === id);
    return user?.name || '';
  }

  return (
    <div className="max-w-7xl">

      <button
        onClick={() => setShowModal(true)}
        className="bg-black text-white px-5 py-2 rounded-lg mb-8"
      >
        Add Task
      </button>

      <DragDropContext onDragEnd={onDragEnd}>

        <div className="grid grid-cols-3 gap-6">

          {['todo', 'doing', 'done'].map((status) => (

            <Droppable droppableId={status} key={status}>
              {(provided) => (

                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="bg-white border rounded-xl p-4 min-h-125"
                >
                  <h2 className="text-sm font-semibold mb-4 capitalize">
                    {status}
                  </h2>

                  {groups[status].map((task: any, index: number) => (

                    <Draggable
                      key={task.id}
                      draggableId={task.id}
                      index={index}
                    >
                      {(prov) => (

                        <div
                          ref={prov.innerRef}
                          {...prov.draggableProps}
                          {...prov.dragHandleProps}
                          className="bg-white border rounded-lg p-3 mb-3 text-sm hover:shadow"
                        >
                          <p>{task.title}</p>

                          {task.assigneeId && (
                            <p className="text-xs text-gray-400 mt-1">
                              {getUserName(task.assigneeId)}
                            </p>
                          )}
                        </div>

                      )}
                    </Draggable>

                  ))}

                  {provided.placeholder}

                </div>

              )}
            </Droppable>

          ))}

        </div>

      </DragDropContext>

      {showModal && (
        <TaskModal
          onCreate={createTask}
          onClose={() => setShowModal(false)}
        />
      )}

    </div>
  );
}
