// Limit temporary textures and buffers still referenced by queued packing commands. The five-model read limit
// in glb.js bounds CPU decodes but a submitted command can outlive all of its source bitmaps.
export class UploadWindow {
  constructor(queue) { this.queue = queue; this.pending = []; this.pixels = this.count = 0; }
  async submit(pixels, pack) {
    // Leave two batches in flight. Only loaders ever wait here. Every waiter checks the window again on waking.
    while (this.pending.length >= 2) await this.pending[0];
    const texture = pack();
    this.pixels += pixels;
    if (++this.count >= 24 || this.pixels >= 2 * 1024 * 1024) {
      this.count = this.pixels = 0;
      const done = () => { this.pending.splice(this.pending.indexOf(fence), 1); };
      const fence = this.queue.onSubmittedWorkDone().then(done, done);
      this.pending.push(fence);
    }
    return texture;
  }
}
