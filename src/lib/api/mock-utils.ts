export function wait(ms = 400) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}
