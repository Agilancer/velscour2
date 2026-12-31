// Bones under WebGL2, written where they hold nobody up.
// Three keeps every skeleton's bones in a picture of its own and writes it anew just before that body is drawn: in the middle of the scene, into the very picture the card is still reading for the frame before.
// Safari draws WebGL through ANGLE on Metal, and there such a write first sends off all commands so far and then waits until the card has let go of the picture (mtl_resources.mm, Texture::replaceRegion:
// flushCommandBuffer, ensureResourceReadyForCPU). On a card that works by tiles the sending-off ends the pass: the whole picture is stored and loaded again, once for each skeleton. Measured on an
// iPhone 17 Pro Max: plain bodies cost 3 ms in a real scene and nothing in a plain one, where the card is done before the next write comes.
// So each skeleton gets RING pictures and takes the next one every time it is written: the one written now was last read RING pictures ago, the card has long let go of it. And it is written at once,
// while three still gathers what is to be drawn (WebGLObjects.update, before the first draw), not when its body's turn comes, and once for a picture of the game where three wrote it for each of its own (twice here). `?bones=late` is the old way, to hold the two against each other.
import * as THREE from 'three';

const RING = 3, old = THREE.Skeleton.prototype.update, gone = THREE.Skeleton.prototype.dispose;
export const BONES = { R: null, late: false, shut: false, written: 0, pass: 0, n: 0 };      // pass: which picture of the game is being drawn (stage.js, render), 0 between two of them

/** Call once with the WebGL renderer. Never under WebGPU: there the bones live in a buffer, and three writes it itself. */
export function earlyBones(R) { BONES.R = R?.isWebGLRenderer ? R : null; }

THREE.Skeleton.prototype.update = function () {
  const R = BONES.R; if (!R || BONES.late || BONES.shut) return old.call(this);      // shut: the card is left alone (stage.close); the bones are reckoned all the same
  if (BONES.pass) { if (this.pass === BONES.pass) return; this.pass = BONES.pass; }      // a picture of the game is several of three's (the scene, and what is drawn of it again behind): nobody moves between them, once is enough
  if (this.boneTexture === null) this.computeBoneTexture();
  let ring = this.ring; if (!ring || ring.of !== this.boneMatrices) { if (ring) for (const t of ring) if (t !== this.boneTexture) t.dispose();      // bones added or taken away (anim/rig.js): a new picture, and a new ring
    const first = this.boneTexture, d = first.image; ring = this.ring = [first]; for (let i = 1; i < RING; i++) ring.push(new THREE.DataTexture(this.boneMatrices, d.width, d.height, first.format, first.type)); ring.of = this.boneMatrices; ring.at = 0; }
  this.boneTexture = ring[ring.at = (ring.at + 1) % RING];
  old.call(this); R.initTexture(this.boneTexture); BONES.written++;
};
THREE.Skeleton.prototype.dispose = function () { const ring = this.ring; if (ring) { for (const t of ring) if (t !== this.boneTexture) t.dispose(); this.ring = null; } return gone.call(this); };
