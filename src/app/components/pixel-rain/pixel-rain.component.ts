import {
	Component,
	DestroyRef,
	ElementRef,
	afterNextRender,
	effect,
	inject,
	signal,
	untracked,
	viewChild,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { VisualEffectsService } from '../../services/visual-effects.service';

interface Raindrop {
	x: number;
	y: number;
	vx: number;
	vy: number;
	length: number;
	width: number;
	bright: boolean;
}

interface SplashParticle {
	x: number;
	y: number;
	vx: number;
	vy: number;
	life: number;
	maxLife: number;
	size: number;
	hot: boolean;
}

interface EdgeDrip {
	x: number;
	y: number;
	dir: -1 | 1;
	targetX: number;
	speed: number;
	life: number;
}

interface ColliderRect {
	left: number;
	right: number;
	top: number;
	bottom: number;
}

/** Colours derived from the theme's CSS variables, so the rain follows the palette */
interface RainPalette {
	head: string;
	headBright: string;
	body: string;
	bodyBright: string;
	tail: string;
	drip: string;
	splashHot: [number, number, number];
	splash: [number, number, number];
	splashFade: [number, number, number];
}

function readPalette(): RainPalette {
	const styles = getComputedStyle(document.documentElement);
	const read = (name: string) => styles.getPropertyValue(name).trim();
	const rgb = (hex: string): [number, number, number] => {
		const n = parseInt(hex.replace('#', ''), 16);
		return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
	};
	const accent = read('--color-accent');
	const bright = read('--color-accent-bright');
	const deep = read('--color-accent-deep');
	const [dr, dg, db] = rgb(deep);

	return {
		head: accent,
		headBright: bright,
		body: deep,
		bodyBright: accent,
		tail: `rgba(${dr}, ${dg}, ${db}, 0.55)`,
		drip: bright,
		splashHot: rgb(read('--color-accent-pale')),
		splash: rgb(bright),
		splashFade: rgb(deep),
	};
}

function rgba([r, g, b]: [number, number, number], alpha: number): string {
	return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
}

@Component({
	selector: 'app-pixel-rain',
	template: `
		<canvas
			#rainCanvas
			class="pixel-rain-canvas"
			[class.hidden]="effects.mode() === 'off'"
			aria-hidden="true">
		</canvas>
	`,
	styles: [`
		.pixel-rain-canvas {
			position: fixed;
			inset: 0;
			width: 100vw;
			height: 100dvh;
			pointer-events: none;
			z-index: -1;
			image-rendering: pixelated;
			image-rendering: crisp-edges;
		}
		.pixel-rain-canvas.hidden {
			display: none;
		}
	`]
})
export class PixelRainComponent {
	private readonly _canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('rainCanvas');

	public readonly effects = inject(VisualEffectsService);
	private readonly _router = inject(Router);
	private readonly _ready = signal(false);

	private _ctx: CanvasRenderingContext2D | null = null;
	private _palette: RainPalette | null = null;
	private _rafId: number | null = null;
	private _width = 0;
	private _height = 0;
	private readonly _pixelSize = 3;
	private readonly _maxSplashes = 240;

	private _drops: Raindrop[] = [];
	private _splashes: SplashParticle[] = [];
	private _drips: EdgeDrip[] = [];
	private _colliders: ColliderRect[] = [];

	private _pointerX = -9999;
	private _pointerY = -9999;
	private _pointerActive = false;

	private _lastFrameTime = 0;
	private _lastColliderSync = 0;

	private readonly _onResize = () => this._resizeCanvas();
	private readonly _onScroll = () => {
		if (this._rafId !== null) this._syncColliders();
	};
	private readonly _onPointerMove = (e: PointerEvent) => {
		this._pointerX = e.clientX;
		this._pointerY = e.clientY;
		this._pointerActive = true;
	};
	private readonly _onPointerLeave = () => {
		this._pointerActive = false;
	};
	private readonly _onPointerDown = (e: PointerEvent) => {
		if (this._rafId === null) return;
		this._spawnSplash(e.clientX, e.clientY, 8, true);
	};

	constructor() {
		const destroyRef = inject(DestroyRef);

		this._router.events.pipe(takeUntilDestroyed()).subscribe((evt) => {
			if (evt instanceof NavigationEnd && this._rafId !== null) {
				requestAnimationFrame(() => this._syncColliders());
			}
		});

		// The canvas only exists in the browser; prerendering skips all of this
		afterNextRender(() => {
			this._ctx = this._canvasRef().nativeElement.getContext('2d');
			if (!this._ctx) return;
			this._palette = readPalette();

			window.addEventListener('resize', this._onResize, { passive: true });
			window.addEventListener('scroll', this._onScroll, { passive: true });
			window.addEventListener('pointermove', this._onPointerMove, { passive: true });
			window.addEventListener('pointerleave', this._onPointerLeave, { passive: true });
			window.addEventListener('pointerdown', this._onPointerDown, { passive: true });
			this._resizeCanvas();
			this._ready.set(true);

			destroyRef.onDestroy(() => {
				this._stop();
				window.removeEventListener('resize', this._onResize);
				window.removeEventListener('scroll', this._onScroll);
				window.removeEventListener('pointermove', this._onPointerMove);
				window.removeEventListener('pointerleave', this._onPointerLeave);
				window.removeEventListener('pointerdown', this._onPointerDown);
			});
		});

		effect(() => {
			if (!this._ready()) return;
			const off = this.effects.mode() === 'off';
			untracked(() => (off ? this._stop() : this._start()));
		});
	}

	private _start(): void {
		this._syncColliders();
		this._ensureDropCount(this._rafId === null);
		if (this._rafId === null) {
			this._lastFrameTime = performance.now();
			this._rafId = requestAnimationFrame(this._tick);
		}
	}

	private _stop(): void {
		if (this._rafId !== null) {
			cancelAnimationFrame(this._rafId);
			this._rafId = null;
		}
		this._drops = [];
		this._splashes = [];
		this._drips = [];
		this._ctx?.clearRect(0, 0, this._width, this._height);
	}

	private _resizeCanvas(): void {
		const canvas = this._canvasRef().nativeElement;
		this._width = window.innerWidth;
		this._height = window.innerHeight;
		canvas.width = this._width;
		canvas.height = this._height;
		if (this._ctx) {
			this._ctx.imageSmoothingEnabled = false;
		}
		if (this._rafId !== null) {
			this._syncColliders();
		}
	}

	private _syncColliders(): void {
		const nodes = document.querySelectorAll<HTMLElement>('[data-rain-collider]');
		const rects: ColliderRect[] = [];
		for (let i = 0; i < nodes.length; i++) {
			const rect = nodes[i].getBoundingClientRect();
			if (rect.width < 12 || rect.height < 12) continue;
			if (rect.bottom < -20 || rect.top > this._height + 20) continue;
			rects.push({
				left: rect.left,
				right: rect.right,
				top: rect.top,
				bottom: rect.bottom,
			});
		}
		this._colliders = rects;
		this._lastColliderSync = performance.now();
	}

	private _targetDropCount(): number {
		const mode = this.effects.mode();
		if (mode === 'off') return 0;
		const densityFactor = Math.min(1.5, Math.max(0.55, this._width / 1280));
		const base = mode === 'storm' ? 145 : 72;
		return Math.round(base * densityFactor);
	}

	private _ensureDropCount(initialSpread = false): void {
		const target = this._targetDropCount();
		while (this._drops.length < target) {
			this._drops.push(this._createDrop(initialSpread));
		}
		if (this._drops.length > target) {
			this._drops.length = target;
		}
	}

	private _createDrop(randomY = false): Raindrop {
		const storm = this.effects.mode() === 'storm';
		const windOn = this.effects.wind();
		const speedBase = storm ? 540 : 340;
		const vy = speedBase + Math.random() * (storm ? 260 : 170);
		const vx = windOn ? (storm ? 115 + Math.random() * 55 : 28 + Math.random() * 22) : 0;

		// Spawn slightly left of viewport when wind blows right
		const x = Math.random() * (this._width + 180) - (windOn ? 140 : 0);
		let y = randomY ? Math.random() * this._height : -16 - Math.random() * 140;

		// Avoid initial spawning inside collider interiors
		if (randomY && this._isInsideAnyCollider(x, y)) {
			y = -16 - Math.random() * 140;
		}

		return {
			x,
			y,
			vx,
			vy,
			length: storm ? 12 + Math.floor(Math.random() * 12) : 9 + Math.floor(Math.random() * 9),
			width: Math.random() > 0.78 ? this._pixelSize + 1 : this._pixelSize,
			bright: Math.random() > 0.65,
		};
	}

	private _isInsideAnyCollider(x: number, y: number): boolean {
		for (let i = 0; i < this._colliders.length; i++) {
			const c = this._colliders[i];
			if (x >= c.left && x <= c.right && y >= c.top && y <= c.bottom) {
				return true;
			}
		}
		return false;
	}

	private _spawnSplash(x: number, y: number, count: number, includeHot = false): void {
		for (let i = 0; i < count; i++) {
			if (this._splashes.length >= this._maxSplashes) break;
			const angle = -Math.PI * (0.15 + Math.random() * 0.7);
			const speed = 55 + Math.random() * 135;
			this._splashes.push({
				x,
				y,
				vx: Math.cos(angle) * speed,
				vy: Math.sin(angle) * speed,
				life: 0,
				maxLife: 0.22 + Math.random() * 0.24,
				size: Math.random() > 0.5 ? this._pixelSize : this._pixelSize - 1,
				hot: includeHot && i === 0,
			});
		}
	}

	private _spawnSideSplash(x: number, y: number): void {
		if (this._splashes.length >= this._maxSplashes) return;
		for (let i = 0; i < 3; i++) {
			this._splashes.push({
				x: x - 2,
				y,
				vx: -(40 + Math.random() * 90),
				vy: -(30 + Math.random() * 80),
				life: 0,
				maxLife: 0.2 + Math.random() * 0.2,
				size: this._pixelSize,
				hot: i === 0,
			});
		}
	}

	private _maybeSpawnEdgeDrip(x: number, collider: ColliderRect): void {
		if (this._drips.length > 26) return;
		const distLeft = x - collider.left;
		const distRight = collider.right - x;
		// Only droplets landing near a card corner run off the edge
		if (distLeft < 34 || distRight < 34) {
			const dir: -1 | 1 = distLeft < distRight ? -1 : 1;
			const targetX = dir === -1 ? collider.left - 2 : collider.right + 2;
			this._drips.push({
				x,
				y: collider.top - this._pixelSize,
				dir,
				targetX,
				speed: 42 + Math.random() * 38,
				life: 0,
			});
		}
	}

	private readonly _tick = (now: number) => {
		this._rafId = requestAnimationFrame(this._tick);

		const dt = Math.min(0.05, Math.max(0.001, (now - this._lastFrameTime) / 1000));
		this._lastFrameTime = now;

		// Keep collider rects fresh for layout shifts / route transitions / filter updates
		if (now - this._lastColliderSync > 220) {
			this._syncColliders();
		}

		this._ensureDropCount();
		this._updatePhysics(dt);
		this._render();
	};

	private _updatePhysics(dt: number): void {
		const storm = this.effects.mode() === 'storm';
		const windOn = this.effects.wind();
		const windVx = windOn ? (storm ? 130 : 34) : 0;

		for (let i = 0; i < this._drops.length; i++) {
			const d = this._drops[i];
			const prevX = d.x;
			const prevY = d.y;

			// Gently converge drop vx toward current wind setting
			d.vx += (windVx - d.vx) * Math.min(1, dt * 6);
			d.x += d.vx * dt;
			d.y += d.vy * dt;

			// Pointer umbrella deflection
			if (this._pointerActive) {
				const dx = d.x - this._pointerX;
				const dy = d.y - this._pointerY;
				if (dx * dx + dy * dy < 30 * 30) {
					this._spawnSplash(d.x, d.y, 3, true);
					this._drops[i] = this._createDrop(false);
					continue;
				}
			}

			// DOM collider check
			let collided = false;
			for (let j = 0; j < this._colliders.length; j++) {
				const c = this._colliders[j];

				// Top edge impact: drop crossed from above c.top to at/below c.top within horizontal bounds
				if (
					d.x >= c.left - 1 &&
					d.x <= c.right + 1 &&
					prevY <= c.top + 4 &&
					d.y >= c.top
				) {
					const impactX = Math.max(c.left, Math.min(c.right, d.x));
					this._spawnSplash(impactX, c.top, storm ? 4 : 3, d.bright);
					if (Math.random() < 0.35) {
						this._maybeSpawnEdgeDrip(impactX, c);
					}
					collided = true;
					break;
				}

				// Left edge impact when wind blows right
				if (
					d.vx > 10 &&
					prevX <= c.left + 3 &&
					d.x >= c.left &&
					d.y >= c.top &&
					d.y <= c.bottom
				) {
					this._spawnSideSplash(c.left, d.y);
					collided = true;
					break;
				}

				// Safety net: if scroll moved a collider over a drop, recycle cleanly without streaking over content
				if (d.x > c.left + 2 && d.x < c.right - 2 && d.y > c.top + 4 && d.y < c.bottom - 2) {
					collided = true;
					break;
				}
			}

			if (collided) {
				this._drops[i] = this._createDrop(false);
				continue;
			}

			// Bottom of viewport impact
			if (d.y >= this._height) {
				if (Math.random() < 0.35) {
					this._spawnSplash(d.x, this._height - 2, 2, false);
				}
				this._drops[i] = this._createDrop(false);
			} else if (d.x > this._width + 80) {
				this._drops[i] = this._createDrop(false);
			}
		}

		// Update edge runoff drips
		for (let i = this._drips.length - 1; i >= 0; i--) {
			const drip = this._drips[i];
			drip.x += drip.dir * drip.speed * dt;
			drip.life += dt;

			const reachedCorner =
				(drip.dir === -1 && drip.x <= drip.targetX) ||
				(drip.dir === 1 && drip.x >= drip.targetX);

			if (reachedCorner || drip.life > 1.2) {
				// Drop falls off the sharp corner as a bright droplet!
				if (reachedCorner && this._splashes.length < this._maxSplashes) {
					this._splashes.push({
						x: drip.targetX,
						y: drip.y + 3,
						vx: drip.dir * 18,
						vy: 45,
						life: 0,
						maxLife: 0.45,
						size: this._pixelSize + 1,
						hot: true,
					});
				}
				this._drips.splice(i, 1);
			}
		}

		// Update splash particles with gravity
		const gravity = 460;
		for (let i = this._splashes.length - 1; i >= 0; i--) {
			const p = this._splashes[i];
			p.life += dt;
			if (p.life >= p.maxLife) {
				this._splashes.splice(i, 1);
				continue;
			}
			p.vy += gravity * dt;
			p.x += p.vx * dt;
			p.y += p.vy * dt;
		}
	}

	private _snap(v: number): number {
		return Math.round(v / this._pixelSize) * this._pixelSize;
	}

	private _render(): void {
		const ctx = this._ctx!;
		const palette = this._palette!;
		ctx.clearRect(0, 0, this._width, this._height);

		const px = this._pixelSize;
		const windOn = this.effects.wind();
		const storm = this.effects.mode() === 'storm';

		// Draw falling pixel raindrops (clipped outside collider interiors so text stays 100% crisp)
		for (let i = 0; i < this._drops.length; i++) {
			const d = this._drops[i];
			const sx = this._snap(d.x);
			const sy = this._snap(d.y);

			const segments = Math.max(2, Math.round(d.length / px));
			const dxStep = windOn ? (storm ? -1 : -0.35) : 0;

			for (let s = segments - 1; s >= 0; s--) {
				const segX = this._snap(sx + s * dxStep * px);
				const segY = sy - s * px;
				if (segY < -px || segY > this._height) continue;
				if (this._isInsideAnyCollider(segX, segY)) continue;

				if (s === 0) {
					ctx.fillStyle = d.bright ? palette.headBright : palette.head;
				} else if (s === 1) {
					ctx.fillStyle = d.bright ? palette.bodyBright : palette.body;
				} else {
					ctx.fillStyle = palette.tail;
				}
				ctx.fillRect(segX, segY, d.width, px);
			}
		}

		// Draw edge-running droplets sliding to card corners
		for (let i = 0; i < this._drips.length; i++) {
			const drip = this._drips[i];
			ctx.fillStyle = palette.drip;
			ctx.fillRect(this._snap(drip.x), this._snap(drip.y), px + 1, px);
		}

		// Draw pixel splashes (keep splashes crisp around edges, never over deep card text)
		for (let i = 0; i < this._splashes.length; i++) {
			const p = this._splashes[i];
			if (this._isInsideAnyCollider(p.x, p.y - 2)) continue;
			const alpha = Math.max(0, 1 - p.life / p.maxLife);
			if (p.hot && alpha > 0.55) {
				ctx.fillStyle = rgba(palette.splashHot, alpha);
			} else if (alpha > 0.45) {
				ctx.fillStyle = rgba(palette.splash, alpha);
			} else {
				ctx.fillStyle = rgba(palette.splashFade, alpha);
			}
			ctx.fillRect(this._snap(p.x), this._snap(p.y), p.size, p.size);
		}
	}
}
