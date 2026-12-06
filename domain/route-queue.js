const less = (a, b) => a.distance < b.distance || (a.distance === b.distance && a.pixel < b.pixel);

export class RouteQueue {
  #items = [];

  push(entry) {
    const queue = this.#items;
    let index = queue.length;
    queue.push(entry);
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (!less(entry, queue[parent])) break;
      queue[index] = queue[parent];
      index = parent;
    }
    queue[index] = entry;
  }

  pop() {
    const queue = this.#items;
    const first = queue[0], last = queue.pop();
    if (!queue.length) return first;
    let index = 0;
    while (index * 2 + 1 < queue.length) {
      const left = index * 2 + 1, right = left + 1;
      const child = right < queue.length && less(queue[right], queue[left]) ? right : left;
      if (!less(queue[child], last)) break;
      queue[index] = queue[child];
      index = child;
    }
    queue[index] = last;
    return first;
  }
}
