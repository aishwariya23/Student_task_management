function throttle(fn, delay) {
  let allow = true;

  return function (...args) {
    if (allow) {
      fn(...args);
      allow = false;

      setTimeout(() => {
        allow = true;
      }, delay);
    }
  };
}

export default throttle;