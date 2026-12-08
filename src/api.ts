export function fetchPrice(guests: number, signal?: AbortSignal): Promise<number> {

  const startedAt: number = performance.now();

  const delay: number = Math.round(300 + Math.random() * 1700);

  console.log("[요청] " + guests + "명 / " + delay + "ms 예정");

  const pricePromise = new Promise<number>((resolve, reject) => {
  
    const timerId = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve(guests * 50000);
    }, delay);

    const onAbort = () => {
      clearTimeout(timerId);
      console.log("[취소] " + guests + "명");
      
      reject(new DOMException('요청 취소 됨', 'AbortError'))
    };

    signal?.addEventListener('abort', onAbort);

  });

  return pricePromise.then((price) => {
    const elapsed = Math.round(performance.now() - startedAt);
    console.log("[응답] " + guests + "명 -> " + price + "원 (" + elapsed + "ms)");

    return price;
  })
}