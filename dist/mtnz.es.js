//#region src/core/Parser.ts
function e(e, t) {
	return e === void 0 ? t : e === "true" || e === "1";
}
function t(e, t) {
	if (e === void 0 || e.trim() === "") return t;
	let n = Number(e);
	return Number.isFinite(n) ? n : t;
}
var n = class {
	static parseElementOptions(n, r) {
		let i = n.dataset, a = {}, o = i.motion || i.mtnz || r.animation;
		o !== void 0 && (a.animation = o);
		let s = e(i.mtnzOnce || i.motionOnce, r.once);
		s !== void 0 && (a.once = s);
		let c = t(i.mtnzOffset || i.motionOffset, r.offset);
		c !== void 0 && (a.offset = c);
		let l = t(i.mtnzDuration || i.motionDuration, r.duration);
		l !== void 0 && (a.duration = l);
		let u = t(i.mtnzDelay || i.motionDelay, r.delay);
		u !== void 0 && (a.delay = u);
		let d = i.mtnzEasing || i.motionEasing || r.easing;
		return d !== void 0 && (a.easing = d), a;
	}
}, r = /* @__PURE__ */ new Map(), i = class {
	static register(e, t) {
		r.set(e, t);
	}
	static get(e) {
		return r.get(e);
	}
	static has(e) {
		return r.has(e);
	}
}, a = class {
	constructor(e, t) {
		this.observer = new IntersectionObserver((t) => {
			t.forEach(e);
		}, t);
	}
	observeAll(e) {
		e.forEach((e) => this.observer.observe(e));
	}
	unobserve(e) {
		this.observer.unobserve(e);
	}
	disconnect() {
		this.observer.disconnect();
	}
}, o = {
	once: !0,
	offset: 0,
	duration: 600,
	delay: 0,
	easing: "ease-out",
	animation: "fade"
}, s = new class {
	constructor() {
		this.observer = null, this.options = { ...o }, this.initialized = !1;
	}
	init(e = {}) {
		this.options = {
			...o,
			...e
		}, this.initialized ||= !0, this.refresh();
	}
	refresh() {
		this.observer?.disconnect(), this.observer = new a((e) => this.handleIntersect(e), {
			rootMargin: `${this.options.offset ?? 0}px 0px ${this.options.offset ?? 0}px 0px`,
			threshold: .1
		}), this.observer.observeAll(this.collectMotionElements());
	}
	destroy() {
		this.observer?.disconnect(), this.observer = null, this.initialized = !1, document.querySelectorAll("[data-mtnz], [data-motion]").forEach((e) => {
			e.style.transition = "none", e.classList.remove("mtnz-animate"), e.style.transform = "", e.style.opacity = "";
		});
	}
	register(e, t) {
		i.register(e, t);
	}
	collectMotionElements() {
		let e = Array.from(document.querySelectorAll("[data-mtnz], [data-motion]"));
		return e.forEach((e) => {
			e.classList.remove("mtnz-animate");
			let t = n.parseElementOptions(e, this.options), r = t.duration ?? 600, a = t.delay ?? 0, o = t.easing ?? "ease-out";
			e.style.transition = `opacity ${r}ms ${o} ${a}ms, transform ${r}ms ${o} ${a}ms`;
			let s = t.animation ?? e.dataset.motion ?? e.dataset.mtnz ?? "fade", c = i.get(s);
			c && (e.style.opacity = c.opacity?.toString() ?? "", e.style.transform = c.transform ?? "");
		}), e;
	}
	handleIntersect(e) {
		let t = e.target;
		if (!e.isIntersecting) return;
		let r = n.parseElementOptions(t, this.options), a = r.once ?? !0, o = r.animation ?? t.dataset.motion ?? t.dataset.mtnz ?? "fade";
		if (i.get(o) && (t.style.opacity = "", t.style.transform = ""), !a) {
			let e = t.style.transition;
			t.style.transition = "none", t.classList.remove("mtnz-animate"), t.offsetHeight, t.style.transition = e;
		}
		t.classList.add("mtnz-animate"), a && this.observer?.unobserve(t);
	}
}(), c = new class {
	init(e = {}) {
		s.init(e);
	}
	refresh() {
		s.refresh();
	}
	destroy() {
		s.destroy();
	}
	register(e, t) {
		s.register(e, t);
	}
}();
//#endregion
export { c as default };
