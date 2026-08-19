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
	duration: 600,
	delay: 0,
	easing: "ease-out"
};
function s(e) {
	return (t, n) => {
		let r = n.duration ?? o.duration, i = n.delay ?? o.delay, a = n.easing ?? o.easing;
		t.style.opacity = "0", t.style.transform = e, t.style.transition = `opacity ${r}ms ${a} ${i}ms, transform ${r}ms ${a} ${i}ms`, t.classList.remove("mtnz-hidden"), t.classList.add("mtnz-visible"), requestAnimationFrame(() => requestAnimationFrame(() => {
			t.style.opacity = "1", t.style.transform = "translate(0, 0)";
		}));
	};
}
var c = s("translateY(16px)"), l = s("translateY(-16px)"), u = s("translateX(16px)"), d = s("translateX(-16px)"), f = s("translate(-16px, 16px)"), p = s("translate(16px, 16px)"), m = s("translate(-16px, -16px)"), h = s("translate(16px, -16px)"), g = c, _ = {
	duration: 600,
	delay: 0,
	easing: "ease-out"
};
function v(e) {
	return (t, n) => {
		let r = n.duration ?? _.duration, i = n.delay ?? _.delay, a = n.easing ?? _.easing;
		t.style.opacity = "0", t.style.transform = e, t.style.transition = `opacity ${r}ms ${a} ${i}ms, transform ${r}ms ${a} ${i}ms`, t.classList.remove("mtnz-hidden"), t.classList.add("mtnz-visible"), requestAnimationFrame(() => requestAnimationFrame(() => {
			t.style.opacity = "1", t.style.transform = "rotateX(0) rotateY(0)";
		}));
	};
}
var y = v("rotateX(90deg)"), b = v("rotateX(-90deg)"), x = v("rotateY(-90deg)"), S = v("rotateY(90deg)"), C = {
	duration: 600,
	delay: 0,
	easing: "ease-out"
};
function w(e) {
	return (t, n) => {
		let r = n.duration ?? C.duration, i = n.delay ?? C.delay, a = n.easing ?? C.easing;
		t.style.opacity = "0", t.style.transform = e, t.style.transition = `opacity ${r}ms ${a} ${i}ms, transform ${r}ms ${a} ${i}ms`, t.classList.remove("mtnz-hidden"), t.classList.add("mtnz-visible"), requestAnimationFrame(() => requestAnimationFrame(() => {
			t.style.opacity = "1", t.style.transform = "translate(0, 0)";
		}));
	};
}
var T = w("translateY(100%)"), E = w("translateY(-100%)"), D = w("translateX(100%)"), O = w("translateX(-100%)"), k = {
	duration: 600,
	delay: 0,
	easing: "ease-out"
}, A = .6, j = 1.2;
function M(e, t) {
	return (n, r) => {
		let i = r.duration ?? k.duration, a = r.delay ?? k.delay, o = r.easing ?? k.easing;
		n.style.opacity = "0", n.style.transform = `${e} scale(${t})`.trim(), n.style.transition = `opacity ${i}ms ${o} ${a}ms, transform ${i}ms ${o} ${a}ms`, n.classList.remove("mtnz-hidden"), n.classList.add("mtnz-visible"), requestAnimationFrame(() => requestAnimationFrame(() => {
			n.style.opacity = "1", n.style.transform = "translate(0, 0) scale(1)";
		}));
	};
}
var N = M("", A), P = M("translateY(16px)", A), F = M("translateY(-16px)", A), I = M("translateX(-16px)", A), L = M("translateX(16px)", A), R = M("", j), z = M("translateY(16px)", j), B = M("translateY(-16px)", j), V = M("translateX(16px)", j), H = M("translateX(-16px)", j), U = {
	once: !0,
	offset: 0,
	duration: 600,
	delay: 0,
	easing: "ease-out",
	animation: "fade"
}, W = new class {
	constructor() {
		this.observer = null, this.options = { ...U }, this.initialized = !1;
	}
	init(e = {}) {
		this.options = {
			...U,
			...e
		}, this.initialized ||= (this.register("fade", g), this.register("fade-up", c), this.register("fade-down", l), this.register("fade-left", u), this.register("fade-right", d), this.register("fade-up-right", f), this.register("fade-up-left", p), this.register("fade-down-right", m), this.register("fade-down-left", h), this.register("flip-up", y), this.register("flip-down", b), this.register("flip-left", x), this.register("flip-right", S), this.register("slide-up", T), this.register("slide-down", E), this.register("slide-left", D), this.register("slide-right", O), this.register("zoom-in", N), this.register("zoom-in-up", P), this.register("zoom-in-down", F), this.register("zoom-in-left", I), this.register("zoom-in-right", L), this.register("zoom-out", R), this.register("zoom-out-up", z), this.register("zoom-out-down", B), this.register("zoom-out-left", V), this.register("zoom-out-right", H), !0), this.refresh();
	}
	refresh() {
		this.observer?.disconnect(), this.observer = new a((e) => this.handleIntersect(e), {
			rootMargin: `${this.options.offset ?? 0}px 0px ${this.options.offset ?? 0}px 0px`,
			threshold: .1
		}), this.observer.observeAll(this.collectMotionElements());
	}
	destroy() {
		this.observer?.disconnect(), this.observer = null, this.initialized = !1;
	}
	register(e, t) {
		i.register(e, t);
	}
	collectMotionElements() {
		let e = Array.from(document.querySelectorAll("[data-mtnz], [data-motion]"));
		return e.forEach((e) => {
			e.classList.add("mtnz-hidden"), e.style.opacity = "0", e.style.willChange = "opacity, transform";
		}), e;
	}
	handleIntersect(e) {
		let t = e.target;
		if (!e.isIntersecting) return;
		let r = n.parseElementOptions(t, this.options), a = r.animation ?? t.dataset.motion ?? t.dataset.mtnz ?? "fade";
		(i.get(a) ?? i.get("fade"))?.(t, r), (r.once ?? !0) && this.observer?.unobserve(t);
	}
}(), G = new class {
	init(e = {}) {
		W.init(e);
	}
	refresh() {
		W.refresh();
	}
	destroy() {
		W.destroy();
	}
	register(e, t) {
		W.register(e, t);
	}
}();
//#endregion
export { G as default };
