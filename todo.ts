type Task = {
  id: number;
  title: string;
  done: boolean;
};

const tasks: Task[] = [
  { id: 1, title: "環境構築", done: true },
  { id: 2, title: "Copilotを試す", done: false },
  { id: 3, title: "GitHubにpushする", done: false },
];

// tasks 配列から done が false のタスクだけを返す関数 getIncompleteTasks を実装してください

function getIncompleteTasks(tasks: Task[]): Task[] {
  return tasks.filter((task) => !task.done);
}

console.log(getIncompleteTasks(tasks));

// done が true のタスクだけを返す関数 getCompletedTasks を実装してください
function getCompletedTasks(tasks: Task[]): Task[] {
  return tasks.filter((task) => task.done);
}

console.log("getCompletedTasksを実行した");
console.log(getCompletedTasks(tasks));  