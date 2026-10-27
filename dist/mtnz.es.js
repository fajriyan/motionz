//#region src/core/Parser.ts
function e(e, t) {
	return e === void 0 ? t : !/^(false|0|no|off)$/i.test(e.trim());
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
		this.observers = /* @__PURE__ */ new Map(), this.options = { ...o };
	}
	init(e = {}) {
		if (this.options = {
			...o,
			...e
		}, typeof IntersectionObserver > "u") {
			this.revealAll();
			return;
		}
		this.refresh();
	}
	refresh() {
		this.disconnectObservers(), this.collectMotionElements().forEach((e) => {
			let t = n.parseElementOptions(e, this.options).offset ?? 0, r = this.observers.get(t);
			r || (r = new a((e) => this.handleIntersect(e), {
				rootMargin: `${t}px 0px ${t}px 0px`,
				threshold: .1
			}), this.observers.set(t, r)), r.observeAll([e]);
		});
	}
	destroy() {
		this.disconnectObservers(), document.querySelectorAll("[data-mtnz], [data-motion]").forEach((e) => {
			e.style.transition = "none", e.style.opacity = "", e.style.transform = "", e.classList.remove("mtnz-animate"), e.classList.add("mtnz-done"), e.offsetHeight, e.style.removeProperty("transition");
		});
	}
	register(e, t) {
		i.register(e, t);
	}
	disconnectObservers() {
		this.observers.forEach((e) => e.disconnect()), this.observers.clear();
	}
	revealAll() {
		document.querySelectorAll("[data-mtnz], [data-motion]").forEach((e) => {
			e.style.transition = "none", e.style.opacity = "", e.style.transform = "", e.classList.add("mtnz-animate"), e.offsetHeight, e.style.removeProperty("transition");
		});
	}
	collectMotionElements() {
		let e = Array.from(document.querySelectorAll("[data-mtnz], [data-motion]"));
		return e.forEach((e) => {
			if (e.classList.contains("mtnz-animate")) {
				e.classList.remove("mtnz-done");
				return;
			}
			let t = n.parseElementOptions(e, this.options), r = t.animation ?? "fade";
			(e.dataset.motion ?? e.dataset.mtnz) || e.setAttribute(e.hasAttribute("data-motion") ? "data-motion" : "data-mtnz", r);
			let a = t.duration ?? 600, o = t.delay ?? 0, s = t.easing ?? "ease-out";
			e.style.transition = "none", e.classList.remove("mtnz-done");
			let c = i.get(r);
			c && (e.style.opacity = c.opacity?.toString() ?? "", e.style.transform = c.transform ?? ""), e.offsetHeight, e.style.transition = `opacity ${a}ms ${s} ${o}ms, transform ${a}ms ${s} ${o}ms`;
		}), e;
	}
	handleIntersect(e) {
		let t = e.target;
		if (!e.isIntersecting) return;
		let r = n.parseElementOptions(t, this.options), a = r.once ?? !0, o = r.animation ?? "fade", s = i.get(o);
		if (!a) {
			let e = t.style.transition;
			t.style.transition = "none", t.classList.remove("mtnz-animate"), s && (t.style.opacity = s.opacity?.toString() ?? "", t.style.transform = s.transform ?? ""), t.offsetHeight, t.style.transition = e;
		}
		s && (t.style.opacity = "", t.style.transform = ""), t.classList.add("mtnz-animate"), a && this.observers.forEach((e) => e.unobserve(t));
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
