import { useCallback, useRef, useState } from 'react';

type Status = 'idle' | 'uploading' | 'success' | 'error' | 'canceled';

export type FileItem<T = any> = {
  id: string;
  file: File;
  status: Status;
  progress: number; // 0 - 100
  result?: T;
  error?: any;
};

export type UseBatchUploadProps<T = any> = {
  files: File[] | FileList;
  /**
   * upload 函数由外部提供，接收 (file, signal, onProgress) => Promise<result>
   * - signal: AbortSignal，可用于取消上传
   * - onProgress: (percentage:number) => void, 可选，0-100
   */
  upload: (
    file: File,
    signal?: AbortSignal,
    onProgress?: (p: number) => void,
  ) => Promise<T>;
  concurrency?: number; // 并发数，默认 3
  onProgress?: (item: FileItem<T>) => void;
  onSuccess?: (item: FileItem<T>) => void;
  onError?: (item: FileItem<T>) => void;
  onComplete?: (items: FileItem<T>[]) => void;
};

export const useBatchUpload = (props: UseBatchUploadProps<T>) => {
  const {
    files,
    upload,
    concurrency = 3,
    onProgress,
    onSuccess,
    onError,
    onComplete,
  } = props;

  const toArray = (files: File[] | FileList) => Array.from(files as FileList);
  const initialItems = toArray(files).map((file, idx) => ({
    id: `${Date.now()}-${idx}-${file.name}`,
    file,
    status: 'idle' as Status,
    progress: 0,
  })) as FileItem<T>[];

  const [items, setItems] = useState<FileItem<T>[]>(initialItems);
  const controllersRef = useRef<Map<string, AbortController>>(new Map());
  const runningRef = useRef(false);

  const updateItem = useCallback((id: string, patch: Partial<FileItem<T>>) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, ...patch } : it)),
    );
  }, []);

  const start = useCallback(async () => {
    if (runningRef.current) return items;
    runningRef.current = true;

    // reset items to initial
    setItems((prev) =>
      prev.map((it) => ({
        ...it,
        status: 'idle',
        progress: 0,
        result: undefined,
        error: undefined,
      })),
    );

    const list = toArray(files).map((file, idx) => ({
      id: `${Date.now()}-${idx}-${file.name}`,
      file,
      status: 'idle' as Status,
      progress: 0,
    })) as FileItem<T>[];
    setItems(list);

    const queue = [...list];
    const results: FileItem<T>[] = [];

    const workers: Promise<void>[] = [];
    const runOne = async (item: FileItem<T>) => {
      if (!runningRef.current) return;
      const controller = new AbortController();
      controllersRef.current.set(item.id, controller);

      updateItem(item.id, { status: 'uploading', progress: 0 });

      try {
        const onProgressLocal = (p: number) => {
          updateItem(item.id, {
            progress: Math.min(100, Math.max(0, Math.round(p))),
          });
          const latest = {
            ...item,
            progress: p,
            status: 'uploading',
          } as FileItem<T>;
          onProgress && onProgress(latest);
        };
        const result = await upload(
          item.file,
          controller.signal,
          onProgressLocal,
        );
        updateItem(item.id, { status: 'success', progress: 100, result });
        const latest = {
          ...item,
          status: 'success',
          progress: 100,
          result,
        } as FileItem<T>;
        onSuccess && onSuccess(latest);
        results.push(latest);
      } catch (err) {
        const canceled =
          err &&
          (err.name === 'AbortError' ||
            (err.message && err.message.includes('aborted')));
        const status: Status = canceled ? 'canceled' : 'error';
        updateItem(item.id, { status, error: err });
        const latest = { ...item, status, error: err } as FileItem<T>;
        onError && onError(latest);
        results.push(latest);
      } finally {
        controllersRef.current.delete(item.id);
      }
    };

    for (let i = 0; i < concurrency; i++) {
      const worker = (async () => {
        while (runningRef.current) {
          const next = queue.shift();
          if (!next) break;
          await runOne(next);
        }
      })();
      workers.push(worker);
    }

    await Promise.all(workers);
    runningRef.current = false;
    onComplete && onComplete(results.length ? results : items);
    return results;
  }, [
    files,
    upload,
    concurrency,
    onProgress,
    onSuccess,
    onError,
    onComplete,
    updateItem,
    items,
  ]);

  const cancel = useCallback(() => {
    runningRef.current = false;
    controllersRef.current.forEach((ctrl) => {
      try {
        ctrl.abort();
      } catch (e) {
        /* ignore */
      }
    });
    controllersRef.current.clear();
    // mark remaining uploading items as canceled
    setItems((prev) =>
      prev.map((it) =>
        it.status === 'uploading'
          ? { ...it, status: 'canceled' as Status }
          : it,
      ),
    );
  }, []);

  return {
    items,
    start,
    cancel,
    isRunning: runningRef.current,
  };
};
