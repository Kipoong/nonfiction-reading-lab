type Task = { key: string; run: () => Promise<void> };

/**
 * 저장 요청을 순서대로 하나씩 보낸다. 실패하면 멈추고, 다시 시도하거나 새 요청이 오면 실패한 것부터 이어서 보낸다.
 * 아직 보내지 않은 마지막 요청과 key가 같으면 새 요청으로 바꾼다(메모를 입력할 때 글자마다 보내지 않기 위함).
 */
export function createWriteQueue(onChange: (failed: boolean) => void) {
  const tasks: Task[] = [];
  let running = false;

  async function drain() {
    if (running) return;
    running = true;
    let failed = false;
    while (tasks.length && !failed) {
      try {
        await tasks[0].run();
        tasks.shift();
      } catch (error) {
        console.error("[저장 실패]", error);
        failed = true;
      }
    }
    running = false;
    onChange(failed);
  }

  return {
    add(key: string, run: Task["run"]) {
      const last = tasks.length - 1;
      const lastIsWaiting = last > 0 || (last === 0 && !running);
      if (lastIsWaiting && tasks[last].key === key) tasks[last] = { key, run };
      else tasks.push({ key, run });
      return drain();
    },
    retry: drain,
    get pending() {
      return tasks.length > 0;
    },
  };
}
