export function fetchPrice(guests: number): Promise<number> {

  const startedAt: number = performance.now();

  const delay: number = Math.round(300 + Math.random() * 1700);

  console.log("[요청] " + guests + "명 / " + delay + "ms 예정");

  const pricePromise = new Promise<number>((resolve) => {
    setTimeout(() => {
      resolve(guests * 50000);
    }, delay);
  });

  return pricePromise.then((price) => {
    const elapsed = Math.round(performance.now() - startedAt);
    console.log("[응답] " + guests + "명 -> " + price + "원 (" + elapsed + "ms)");

    return price;
  })
}