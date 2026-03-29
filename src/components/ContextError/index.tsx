import { createContext, useContext, useState } from 'react';
import { RouterNav } from '../../route';
import ContextTest from '../ContextTest';
// import AppMain from '../../App';

type Task = { id: number; title: string };

const TaskContext = createContext<{
  tasks: Task[];
  onRefreshCurrentTask: (id: number) => Promise<void>;
} | null>(null);

function TaskProvider({ children }) {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Task 1' },
    { id: 2, title: 'Task 2' },
  ]);

  // ❌ 错误：异步函数里直接用闭包里的 tasks，可能是旧值
  const onRefreshCurrentTask = async (id: number) => {
    // 模拟异步请求
    await new Promise((r) => setTimeout(r, 1000));
    const handleData = JSON.parse(JSON.stringify(tasks));
    console.log('before refresh, tasks =', handleData);

    // 这里的 tasks 可能已经不是最新的了！
    const newTasks = handleData.map((t) =>
      t.id === id ? { ...t, title: t.title + ' ✅ refreshed' } : t,
    );

    setTasks(newTasks);
  };

  return (
    <TaskContext.Provider value={{ tasks, onRefreshCurrentTask }}>
      {children}
    </TaskContext.Provider>
  );
}

function TaskList() {
  const ctx = useContext(TaskContext);
  if (!ctx) return null;

  return (
    <ul>
      {ctx.tasks.map((task) => (
        <li key={task.id}>
          {task.title}
          <button onClick={() => ctx.onRefreshCurrentTask(task.id)}>
            Refresh
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <RouterNav />
      <TaskList />
      <ContextTest />
      {/* <AppMain /> */}
    </TaskProvider>
  );
}
