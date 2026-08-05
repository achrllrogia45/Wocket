import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  O as n,
  P as r,
  _ as i,
  j as a,
  l as o,
  s,
  u as c,
  w as l,
  y as u,
} from "./react.Dfbt0i5D.mjs";
import { S as d, a as f, r as p, t as m } from "./motion.D-y5jsTr.mjs";
import {
  C as h,
  E as g,
  G as _,
  L as v,
  R as y,
  S as b,
  T as x,
  _t as S,
  a as C,
  at as ee,
  ct as w,
  d as T,
  ft as E,
  h as D,
  ht as O,
  i as k,
  j as A,
  k as j,
  lt as te,
  mt as ne,
  nt as re,
  o as M,
  ot as ie,
  p as N,
  pt as P,
  rt as F,
  st as I,
  y as L,
  yt as R,
  z,
} from "./framer.D59CD5Zv.mjs";
import { a as ae, c as oe, i as se, o as B, r as V, s as ce } from "./shared-lib.BX3RV54w.mjs";
import le, { t as ue } from "./pbwbzJjlRq-rjISHSs4CQb4ET58pc8WilSM1ymtm2bI.DFA0KEk3.mjs";
function H(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var U,
  W,
  G,
  de,
  fe,
  pe,
  me,
  he,
  ge,
  _e,
  K,
  ve = e(() => {
    (s(),
      _(),
      m(),
      l(),
      oe(),
      (U = { SajN8vaHH: { hover: !0 }, vG3QV76bs: { hover: !0 } }),
      (W = [`SajN8vaHH`, `vG3QV76bs`, `qk0rdQW2i`, `VdJCyDSPC`]),
      (G = `framer-1fTxW`),
      (de = {
        qk0rdQW2i: `framer-v-1qrmjbj`,
        SajN8vaHH: `framer-v-e8xpxn`,
        VdJCyDSPC: `framer-v-1fwzw9f`,
        vG3QV76bs: `framer-v-1fc7729`,
      }),
      (fe = { delay: 0, duration: 0.4, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (pe = ({ value: e, children: n }) => {
        let r = t(f),
          i = e ?? r.transition,
          s = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return o(f.Provider, { value: s, children: n });
      }),
      (me = {
        "Dark - Phone": `VdJCyDSPC`,
        Dark: `vG3QV76bs`,
        Desktop: `SajN8vaHH`,
        Phone: `qk0rdQW2i`,
      }),
      (he = d.create(r)),
      (ge = ({
        buttonText: e,
        click: t,
        height: n,
        id: r,
        link: i,
        newTab: a,
        width: o,
        ...s
      }) => ({
        ...s,
        Kiib3s3Y3: e ?? s.Kiib3s3Y3 ?? `Reserve a Table`,
        toG7h_P8o: i ?? s.toG7h_P8o,
        variant: me[s.variant] ?? s.variant ?? `SajN8vaHH`,
        y52N__y54: t ?? s.y52N__y54,
        Y5KJgXrXk: a ?? s.Y5KJgXrXk,
      })),
      (_e = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (K = O(
        i(function (e, t) {
          let i = n(null),
            a = t ?? i,
            s = u(),
            { activeLocale: l, setLocale: f } = w(),
            m = F(),
            {
              style: g,
              className: _,
              layoutId: v,
              variant: y,
              Kiib3s3Y3: b,
              toG7h_P8o: x,
              Y5KJgXrXk: S,
              y52N__y54: C,
              ...ee
            } = ge(e),
            {
              baseVariant: T,
              classNames: E,
              clearLoadingGesture: O,
              gestureHandlers: k,
              gestureVariant: A,
              isLoading: te,
              setGestureState: M,
              setVariant: ie,
              variants: P,
            } = ne({
              cycleOrder: W,
              defaultVariant: `SajN8vaHH`,
              enabledGestures: U,
              ref: a,
              variant: y,
              variantClassNames: de,
            }),
            I = _e(e, P),
            { activeVariantCallback: L, delay: R } = re(T),
            oe = L(async (...e) => {
              if ((M({ isPressed: !1 }), C && (await C(...e)) === !1)) return !1;
            }),
            se = j(G, ae),
            B = () => ![`SajN8vaHH-hover`, `vG3QV76bs-hover`].includes(A),
            V = () => ![`qk0rdQW2i`, `VdJCyDSPC`].includes(T);
          return o(p, {
            id: v ?? s,
            children: o(he, {
              animate: P,
              initial: !1,
              children: o(pe, {
                value: fe,
                children: o(D, {
                  href: x,
                  motionChild: !0,
                  nodeId: `SajN8vaHH`,
                  openInNewTab: S,
                  scopeId: `hRwkGG2AM`,
                  smoothScroll: !0,
                  children: c(d.a, {
                    ...ee,
                    ...k,
                    className: `${j(se, `framer-e8xpxn`, _, E)} framer-131g46t`,
                    "data-border": !0,
                    "data-framer-name": `Desktop`,
                    "data-highlight": !0,
                    layoutDependency: I,
                    layoutId: `SajN8vaHH`,
                    onTap: oe,
                    ref: a,
                    style: {
                      "--border-bottom-width": `1px`,
                      "--border-color": `var(--token-d22c1e0e-1f77-49e2-9194-a8acf6b7c20d, rgb(90, 8, 8))`,
                      "--border-left-width": `1px`,
                      "--border-right-width": `1px`,
                      "--border-style": `solid`,
                      "--border-top-width": `1px`,
                      backgroundColor: `var(--token-3ffaa9c2-791f-45bd-8707-a544016f8126, rgb(254, 228, 115))`,
                      borderBottomLeftRadius: 100,
                      borderBottomRightRadius: 100,
                      borderTopLeftRadius: 100,
                      borderTopRightRadius: 100,
                      ...g,
                    },
                    variants: {
                      VdJCyDSPC: {
                        backgroundColor: `var(--token-d22c1e0e-1f77-49e2-9194-a8acf6b7c20d, rgb(90, 8, 8))`,
                      },
                      vG3QV76bs: {
                        backgroundColor: `var(--token-d22c1e0e-1f77-49e2-9194-a8acf6b7c20d, rgb(90, 8, 8))`,
                      },
                    },
                    ...H(
                      {
                        "SajN8vaHH-hover": { "data-framer-name": void 0 },
                        "vG3QV76bs-hover": { "data-framer-name": void 0 },
                        qk0rdQW2i: { "data-framer-name": `Phone` },
                        VdJCyDSPC: { "data-framer-name": `Dark - Phone` },
                        vG3QV76bs: { "data-framer-name": `Dark` },
                      },
                      T,
                      A
                    ),
                    children: [
                      B() &&
                        o(d.div, {
                          className: `framer-1tj0gza`,
                          "data-framer-name": `Left Image`,
                          layoutDependency: I,
                          layoutId: `D9S7Z1r3r`,
                          children: o(N, {
                            background: {
                              alt: `Decor Image`,
                              fit: `fill`,
                              intrinsicHeight: 39,
                              intrinsicWidth: 39,
                              loading: z((m?.y || 0) + 0 + 0 + 5),
                              pixelHeight: 39,
                              pixelWidth: 39,
                              sizes: `40px`,
                              src: `../../assets/images/5c8KXL893QSjw7fBMju1yg59ac.svg`,
                            },
                            className: `framer-1r5l7yz`,
                            "data-framer-name": `Image`,
                            layoutDependency: I,
                            layoutId: `FCQbaRa7D`,
                          }),
                        }),
                      c(d.div, {
                        className: `framer-yzwr19`,
                        "data-framer-name": `Content`,
                        layoutDependency: I,
                        layoutId: `aB0i6k2Dd`,
                        children: [
                          o(h, {
                            __fromCanvasComponent: !0,
                            children: o(r, {
                              children: o(d.p, {
                                className: `framer-styles-preset-xxc5nq`,
                                "data-styles-preset": `o4KFDbv09`,
                                dir: `auto`,
                                children: `Reserve a Table`,
                              }),
                            }),
                            className: `framer-8n3lrn`,
                            "data-framer-name": `Default Text`,
                            fonts: [`Inter`],
                            layoutDependency: I,
                            layoutId: `JufAQ95GX`,
                            style: {
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            text: b,
                            variants: {
                              VdJCyDSPC: {
                                "--extracted-r6o4lv": `var(--token-3ffaa9c2-791f-45bd-8707-a544016f8126, rgb(254, 228, 115))`,
                              },
                              vG3QV76bs: {
                                "--extracted-r6o4lv": `var(--token-3ffaa9c2-791f-45bd-8707-a544016f8126, rgb(254, 228, 115))`,
                              },
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...H(
                              {
                                VdJCyDSPC: {
                                  children: o(r, {
                                    children: o(d.p, {
                                      className: `framer-styles-preset-xxc5nq`,
                                      "data-styles-preset": `o4KFDbv09`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-3ffaa9c2-791f-45bd-8707-a544016f8126, rgb(254, 228, 115)))`,
                                      },
                                      children: `Reserve a Table`,
                                    }),
                                  }),
                                },
                                vG3QV76bs: {
                                  children: o(r, {
                                    children: o(d.p, {
                                      className: `framer-styles-preset-xxc5nq`,
                                      "data-styles-preset": `o4KFDbv09`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-3ffaa9c2-791f-45bd-8707-a544016f8126, rgb(254, 228, 115)))`,
                                      },
                                      children: `Reserve a Table`,
                                    }),
                                  }),
                                },
                              },
                              T,
                              A
                            ),
                          }),
                          V() &&
                            o(h, {
                              __fromCanvasComponent: !0,
                              children: o(r, {
                                children: o(d.p, {
                                  className: `framer-styles-preset-xxc5nq`,
                                  "data-styles-preset": `o4KFDbv09`,
                                  dir: `auto`,
                                  children: `Reserve a Table`,
                                }),
                              }),
                              className: `framer-awey1l`,
                              "data-framer-name": `Hover Text`,
                              fonts: [`Inter`],
                              layoutDependency: I,
                              layoutId: `goOwBYXax`,
                              style: {
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              text: b,
                              variants: {
                                vG3QV76bs: {
                                  "--extracted-r6o4lv": `var(--token-3ffaa9c2-791f-45bd-8707-a544016f8126, rgb(254, 228, 115))`,
                                },
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                              ...H(
                                {
                                  vG3QV76bs: {
                                    children: o(r, {
                                      children: o(d.p, {
                                        className: `framer-styles-preset-xxc5nq`,
                                        "data-styles-preset": `o4KFDbv09`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-3ffaa9c2-791f-45bd-8707-a544016f8126, rgb(254, 228, 115)))`,
                                        },
                                        children: `Reserve a Table`,
                                      }),
                                    }),
                                  },
                                },
                                T,
                                A
                              ),
                            }),
                        ],
                      }),
                      B() &&
                        o(d.div, {
                          className: `framer-1k0bhz8`,
                          "data-framer-name": `Right Image`,
                          layoutDependency: I,
                          layoutId: `qLtSXnG7e`,
                          children: o(N, {
                            background: {
                              alt: `Decor Image`,
                              fit: `fill`,
                              intrinsicHeight: 50,
                              intrinsicWidth: 46,
                              loading: z((m?.y || 0) + (m?.height || 56) - 50 + 0 + 5),
                              pixelHeight: 50,
                              pixelWidth: 46,
                              sizes: `40px`,
                              src: `../../assets/images/NFCeCkj6iEm3ekgWOvO3ONf6EQ.svg`,
                            },
                            className: `framer-cad79c`,
                            "data-framer-name": `Image`,
                            layoutDependency: I,
                            layoutId: `v0g1ChWPm`,
                          }),
                        }),
                    ],
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-1fTxW.framer-131g46t, .framer-1fTxW .framer-131g46t { display: block; }`,
          `.framer-1fTxW.framer-e8xpxn { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 16px 30px 16px 30px; position: relative; text-decoration: none; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-1fTxW .framer-1tj0gza { -webkit-user-select: none; align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 50px; justify-content: center; left: -70px; overflow: visible; padding: 0px; pointer-events: none; position: absolute; top: 0px; user-select: none; width: 50px; z-index: 0; }`,
          `.framer-1fTxW .framer-1r5l7yz, .framer-1fTxW .framer-cad79c { flex: none; height: 40px; overflow: hidden; position: relative; width: 40px; will-change: var(--framer-will-change-filter-override, filter); }`,
          `.framer-1fTxW .framer-yzwr19 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 24px; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
          `.framer-1fTxW .framer-8n3lrn, .framer-1fTxW .framer-awey1l { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-1fTxW .framer-1k0bhz8 { -webkit-user-select: none; align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 50px; justify-content: center; overflow: visible; padding: 0px; pointer-events: none; position: absolute; right: -70px; user-select: none; width: 50px; z-index: 0; }`,
          `.framer-1fTxW.framer-v-1qrmjbj .framer-yzwr19, .framer-1fTxW.framer-v-1fwzw9f .framer-yzwr19 { height: min-content; }`,
          `.framer-1fTxW.framer-v-e8xpxn.hover .framer-yzwr19, .framer-1fTxW.framer-v-1fc7729.hover .framer-yzwr19 { justify-content: flex-end; }`,
          ...B,
          `.framer-1fTxW[data-border="true"]::after, .framer-1fTxW [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-1fTxW`
      )),
      (K.displayName = `Button`),
      (K.defaultProps = { height: 56, width: 186 }),
      g(K, {
        variant: {
          options: [`SajN8vaHH`, `vG3QV76bs`, `qk0rdQW2i`, `VdJCyDSPC`],
          optionTitles: [`Desktop`, `Dark`, `Phone`, `Dark - Phone`],
          title: `Variant`,
          type: M.Enum,
        },
        Kiib3s3Y3: {
          defaultValue: `Reserve a Table`,
          displayTextArea: !0,
          title: `Button text`,
          type: M.String,
        },
        onKiib3s3Y3Change: { changes: `Kiib3s3Y3`, type: M.ChangeHandler },
        toG7h_P8o: { title: `Link`, type: M.Link },
        Y5KJgXrXk: { defaultValue: !1, title: `New Tab`, type: M.Boolean },
        onY5KJgXrXkChange: { changes: `Y5KJgXrXk`, type: M.ChangeHandler },
        y52N__y54: { title: `Click`, type: M.EventHandler },
      }),
      x(
        K,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...y(ce),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function ye(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var be,
  xe,
  Se,
  Ce,
  we,
  Te,
  Ee,
  De,
  Oe,
  q,
  ke = e(() => {
    (s(),
      _(),
      m(),
      l(),
      (be = [`c3Hj7g5p6`, `e4KXpxrO8`, `hJ8HvY8MK`, `O0feXDtQT`]),
      (xe = `framer-oXusu`),
      (Se = {
        c3Hj7g5p6: `framer-v-7ryr39`,
        e4KXpxrO8: `framer-v-j2ao4q`,
        hJ8HvY8MK: `framer-v-1czgmzz`,
        O0feXDtQT: `framer-v-ep2hcv`,
      }),
      (Ce = { delay: 0, duration: 0.4, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (we = ({ value: e, children: n }) => {
        let r = t(f),
          i = e ?? r.transition,
          s = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return o(f.Provider, { value: s, children: n });
      }),
      (Te = {
        "Pause - Desktop": `c3Hj7g5p6`,
        "Pause - Phone": `hJ8HvY8MK`,
        "Play - Desktop": `e4KXpxrO8`,
        "Play - Phone": `O0feXDtQT`,
      }),
      (Ee = d.create(r)),
      (De = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Te[r.variant] ?? r.variant ?? `c3Hj7g5p6`,
      })),
      (Oe = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (q = O(
        i(function (e, t) {
          let r = n(null),
            i = t ?? r,
            a = u(),
            { activeLocale: s, setLocale: c } = w(),
            l = F(),
            { style: f, className: m, layoutId: h, variant: g, ..._ } = De(e),
            {
              baseVariant: v,
              classNames: y,
              clearLoadingGesture: b,
              gestureHandlers: x,
              gestureVariant: S,
              isLoading: C,
              setGestureState: ee,
              setVariant: T,
              variants: E,
            } = ne({
              cycleOrder: be,
              defaultVariant: `c3Hj7g5p6`,
              ref: i,
              variant: g,
              variantClassNames: Se,
            }),
            D = Oe(e, E),
            O = j(xe);
          return o(p, {
            id: h ?? a,
            children: o(Ee, {
              animate: E,
              initial: !1,
              children: o(we, {
                value: Ce,
                children: o(d.div, {
                  ..._,
                  ...x,
                  "aria-label": `Video`,
                  className: j(O, `framer-7ryr39`, m, y),
                  "data-framer-name": `Pause - Desktop`,
                  layoutDependency: D,
                  layoutId: `c3Hj7g5p6`,
                  ref: i,
                  style: { ...f },
                  ...ye(
                    {
                      e4KXpxrO8: { "data-framer-name": `Play - Desktop` },
                      hJ8HvY8MK: { "data-framer-name": `Pause - Phone` },
                      O0feXDtQT: { "data-framer-name": `Play - Phone` },
                    },
                    v,
                    S
                  ),
                  children: o(N, {
                    background: {
                      alt: ``,
                      fit: `fill`,
                      intrinsicHeight: 768,
                      intrinsicWidth: 1366,
                      loading: z((l?.y || 0) + (0 + ((l?.height || 700) - 0 - 646) / 2)),
                      pixelHeight: 768,
                      pixelWidth: 1366,
                      sizes: `1149px`,
                      src: `../../assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png`,
                      srcSet: `../../assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png?scale-down-to=512&width=1366&height=768 512w,../../assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png?scale-down-to=1024&width=1366&height=768 1024w,../../assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png 1366w`,
                    },
                    className: `framer-1lvp9nc`,
                    "data-framer-name": `Teks paragraf Anda`,
                    layoutDependency: D,
                    layoutId: `MOSG1x8U_`,
                    ...ye(
                      {
                        hJ8HvY8MK: {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            intrinsicHeight: 768,
                            intrinsicWidth: 1366,
                            loading: z((l?.y || 0) + (0 + ((l?.height || 500) - 0 - 646) / 2)),
                            pixelHeight: 768,
                            pixelWidth: 1366,
                            sizes: `1149px`,
                            src: `../../assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png`,
                            srcSet: `../../assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png?scale-down-to=512&width=1366&height=768 512w,../../assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png?scale-down-to=1024&width=1366&height=768 1024w,../../assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png 1366w`,
                          },
                        },
                        O0feXDtQT: {
                          background: {
                            alt: ``,
                            fit: `fill`,
                            intrinsicHeight: 768,
                            intrinsicWidth: 1366,
                            loading: z((l?.y || 0) + (0 + ((l?.height || 500) - 0 - 646) / 2)),
                            pixelHeight: 768,
                            pixelWidth: 1366,
                            sizes: `1149px`,
                            src: `../../assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png`,
                            srcSet: `../../assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png?scale-down-to=512&width=1366&height=768 512w,../../assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png?scale-down-to=1024&width=1366&height=768 1024w,../../assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png 1366w`,
                          },
                        },
                      },
                      v,
                      S
                    ),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-oXusu.framer-1kjbber, .framer-oXusu .framer-1kjbber { display: block; }`,
          `.framer-oXusu.framer-7ryr39 { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 700px; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 713px; }`,
          `.framer-oXusu .framer-1lvp9nc { aspect-ratio: 1.7786458333333333 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 646px); overflow: visible; position: relative; width: 1149px; }`,
          `.framer-oXusu.framer-v-1czgmzz.framer-7ryr39, .framer-oXusu.framer-v-ep2hcv.framer-7ryr39 { height: 500px; }`,
        ],
        `framer-oXusu`
      )),
      (q.displayName = `BG VIdeo`),
      (q.defaultProps = { height: 700, width: 713 }),
      g(q, {
        variant: {
          options: [`c3Hj7g5p6`, `e4KXpxrO8`, `hJ8HvY8MK`, `O0feXDtQT`],
          optionTitles: [`Pause - Desktop`, `Play - Desktop`, `Pause - Phone`, `Play - Phone`],
          title: `Variant`,
          type: M.Enum,
        },
      }),
      x(q, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }),
  Ae,
  je,
  Me,
  Ne,
  Pe,
  Fe,
  Ie,
  Le,
  Re,
  ze,
  J,
  Be,
  Ve,
  Y,
  He,
  Ue,
  We,
  X,
  Ge,
  Z,
  Ke,
  qe,
  Q,
  $;
e(() => {
  (s(),
    _(),
    m(),
    l(),
    se(),
    ve(),
    ke(),
    ue(),
    (Ae = v(q)),
    (je = R(d.div)),
    (Me = v(K)),
    (Ne = R(C)),
    (Pe = S(d.div)),
    (Fe = v(V)),
    (Ie = {
      I1cn6U7kL: `(min-width: 810px) and (max-width: 1199.98px)`,
      u7H54mk8U: `(max-width: 809.98px)`,
      WQLkyLRf1: `(min-width: 1200px)`,
    }),
    (Le = [`category`]),
    (Re = `framer-XXM2G`),
    (ze = {
      I1cn6U7kL: `framer-v-1sj4txn`,
      u7H54mk8U: `framer-v-103blqe`,
      WQLkyLRf1: `framer-v-72rtr7`,
    }),
    (J = (e, t, n) => (e && t ? `position` : n)),
    (Be = {
      opacity: 1,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      transition: { delay: 0.8, duration: 0.4, ease: [0.44, 0, 0.56, 1], type: `tween` },
      x: 0,
      y: 0,
    }),
    (Ve = {
      opacity: 0.001,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 0,
      y: 50,
    }),
    (Y = (...e) => {
      for (let t of e) if (t && typeof t == `string`) return t;
    }),
    (He = {
      opacity: 1,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      transition: { delay: 0.6, duration: 0.4, ease: [0.44, 0, 0.56, 1], type: `tween` },
      x: 0,
      y: 0,
    }),
    (Ue = {
      opacity: 0.001,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 0,
      y: 20,
    }),
    (We = {
      opacity: 0,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 0,
      y: 50,
    }),
    (X = { delay: 0.4, duration: 0.4, ease: [0.44, 0, 0.56, 1], type: `tween` }),
    (Ge = {
      opacity: 0,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      transition: X,
      x: 0,
      y: 50,
    }),
    (Z = { Desktop: `WQLkyLRf1`, Phone: `u7H54mk8U`, Tablet: `I1cn6U7kL` }),
    (Ke = ({ value: e }) =>
      I()
        ? null
        : o(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
    (qe = ({ height: e, id: t, width: n, ...r }) => ({
      ...r,
      variant: Z[r.variant] ?? r.variant ?? `WQLkyLRf1`,
    })),
    (Q = O(
      i(function (e, i) {
        let s = n(null),
          l = i ?? s,
          m = u(),
          { activeLocale: g, setLocale: _ } = w(),
          v = F(),
          { style: y, className: x, layoutId: S, variant: D, ...O } = qe(e);
        te(a(() => le({}, g), [g]));
        let [A, ne] = ie(D, Ie, !1),
          re = j(Re),
          M = t(T)?.isLayoutTemplate,
          N = !!t(f)?.transition?.layout,
          I = J(M, N),
          R = E(`tw4xz0inu`),
          z = n(null);
        return (
          P(),
          ee({}),
          o(T.Provider, {
            value: {
              activeVariantId: A,
              humanReadableVariantMap: Z,
              primaryVariantId: `WQLkyLRf1`,
              variantClassNames: ze,
            },
            children: c(p, {
              id: S ?? m,
              children: [
                o(Ke, { value: `html body { background: rgb(227, 116, 116); }` }),
                o(d.div, {
                  ...O,
                  className: j(re, `framer-72rtr7`, x),
                  ref: l,
                  style: { ...y },
                  children: c(d.main, {
                    className: `framer-1qeauru`,
                    "data-framer-name": `Main`,
                    layout: I,
                    children: [
                      o(`section`, {
                        className: `framer-s5kkf4`,
                        "data-framer-name": `Hero`,
                        id: R,
                        ref: z,
                        children: o(`div`, {
                          className: `framer-vxicr3`,
                          "data-framer-name": `Container`,
                          children: o(je, {
                            animate: Be,
                            className: `framer-1iqd30f`,
                            "data-border": !0,
                            "data-framer-appear-id": `1iqd30f`,
                            "data-framer-name": `Bottom`,
                            initial: Ve,
                            optimized: !0,
                            children: o(L, {
                              breakpoint: A,
                              overrides: {
                                u7H54mk8U: {
                                  width: `calc(min(${v?.width || `100vw`}, 1360px) - 40px)`,
                                },
                              },
                              children: o(k, {
                                height: 630,
                                width: `calc(min(${v?.width || `100vw`}, 1360px) - 60px)`,
                                children: o(C, {
                                  className: `framer-1s65336-container`,
                                  nodeId: `ZWkD7pDGv`,
                                  scopeId: `augiA20Il`,
                                  children: o(L, {
                                    breakpoint: A,
                                    overrides: {
                                      I1cn6U7kL: { variant: Y(`hJ8HvY8MK`) },
                                      u7H54mk8U: { variant: Y(`hJ8HvY8MK`) },
                                    },
                                    children: o(q, {
                                      height: `100%`,
                                      id: `ZWkD7pDGv`,
                                      layoutId: `ZWkD7pDGv`,
                                      style: { height: `100%`, width: `100%` },
                                      variant: Y(`c3Hj7g5p6`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            }),
                          }),
                        }),
                      }),
                      c(`section`, {
                        className: `framer-1mroiec`,
                        "data-framer-name": `About`,
                        children: [
                          o(b, {
                            links: [
                              { href: { webPageId: `JWHuBoHwD` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `JWHuBoHwD` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `JWHuBoHwD` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              o(k, {
                                height: 56,
                                children: o(Ne, {
                                  animate: He,
                                  className: `framer-4rfiqw-container`,
                                  "data-framer-appear-id": `4rfiqw`,
                                  initial: Ue,
                                  nodeId: `I0ABcE6d2`,
                                  optimized: !0,
                                  rendersWithMotion: !0,
                                  scopeId: `augiA20Il`,
                                  children: o(L, {
                                    breakpoint: A,
                                    overrides: {
                                      I1cn6U7kL: { toG7h_P8o: e[1] },
                                      u7H54mk8U: { toG7h_P8o: e[2] },
                                    },
                                    children: o(K, {
                                      height: `100%`,
                                      id: `I0ABcE6d2`,
                                      Kiib3s3Y3: `Lihat semua menu`,
                                      layoutId: `I0ABcE6d2`,
                                      toG7h_P8o: e[0],
                                      variant: Y(`SajN8vaHH`),
                                      width: `100%`,
                                      Y5KJgXrXk: !1,
                                    }),
                                  }),
                                }),
                              }),
                          }),
                          o(`div`, {
                            className: `framer-1poa1ob`,
                            "data-framer-name": `Container`,
                            children: o(`div`, {
                              className: `framer-omzfxi`,
                              "data-framer-name": `Content`,
                              children: o(Pe, {
                                __framer__animate: { transition: X },
                                __framer__animateOnce: !0,
                                __framer__enter: We,
                                __framer__exit: Ge,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: 0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                className: `framer-1nm42gn`,
                                "data-framer-name": `Heading/Button`,
                                children: o(h, {
                                  __fromCanvasComponent: !0,
                                  children: o(r, {
                                    children: o(`p`, {
                                      dir: `auto`,
                                      style: {
                                        "--font-selector": `QXJpYWw=`,
                                        "--framer-font-family": `"Arial", sans-serif`,
                                        "--framer-text-alignment": `justify`,
                                        "--framer-text-color": `rgb(254, 182, 82)`,
                                      },
                                      children: `Yoju Cold-Pressed hadir sebagai pilihan terbaik untuk nutrisi harianmu karena dibuat murni dari 100% buah dan sayur segar pilihan tanpa tambahan air, gula tebu, maupun pemanis buatan. Dengan teknologi cold-pressed yang memproses buah tanpa suhu panas, seluruh kandungan vitamin, enzim, dan nutrisi alami tetap terjaga utuh sempurna. Kami juga berkomitmen penuh untuk tidak menggunakan bahan pengawet apa pun dan selalu memproduksinya secara segar setiap hari demi memastikan kualitas terbaik langsung sampai ke tanganmu`,
                                    }),
                                  }),
                                  className: `framer-186cte0`,
                                  fonts: [`Arial`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            }),
                          }),
                        ],
                      }),
                      o(k, {
                        children: o(C, {
                          className: `framer-12c41tf-container`,
                          isAuthoredByUser: !0,
                          isModuleExternal: !0,
                          nodeId: `hoQ2i0Nd2`,
                          scopeId: `augiA20Il`,
                          children: o(V, {
                            height: `100%`,
                            id: `hoQ2i0Nd2`,
                            intensity: 22,
                            layoutId: `hoQ2i0Nd2`,
                            width: `100%`,
                          }),
                        }),
                      }),
                    ],
                  }),
                }),
                o(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      }),
      [
        `.framer-XXM2G.framer-lux5qc, .framer-XXM2G .framer-lux5qc { display: block; }`,
        `.framer-XXM2G.framer-72rtr7 { align-content: center; align-items: center; background-color: #e37474; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-XXM2G .framer-1qeauru { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-XXM2G .framer-s5kkf4 { align-content: center; align-items: center; background-color: #fcbc50; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 99px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-XXM2G .framer-vxicr3 { align-content: center; align-items: center; background-color: var(--token-8cd5b72c-121e-48e5-92f8-1e155056bb50, #f8f1cb); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1360px; overflow: visible; padding: 0px 30px 0px 30px; position: relative; width: 100%; }`,
        `.framer-XXM2G .framer-1iqd30f { --border-bottom-width: 1px; --border-color: #fffefc; --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; border-top-left-radius: 50px; border-top-right-radius: 50px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-effect-override, transform); z-index: 2; }`,
        `.framer-XXM2G .framer-1s65336-container { flex: none; height: 630px; position: relative; width: 100%; }`,
        `.framer-XXM2G .framer-1mroiec { align-content: center; align-items: center; background-color: #fffbed; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 42px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 38px 0px 38px 0px; position: relative; width: 100%; }`,
        `.framer-XXM2G .framer-4rfiqw-container { flex: none; height: auto; position: relative; width: auto; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-XXM2G .framer-1poa1ob { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1020px; overflow: visible; padding: 0px 30px 0px 30px; position: relative; width: 100%; }`,
        `.framer-XXM2G .framer-omzfxi { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 30px; height: min-content; justify-content: flex-start; max-width: 960px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-XXM2G .framer-1nm42gn { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 0px 10px; height: min-content; justify-content: center; overflow: visible; padding: 10px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-XXM2G .framer-186cte0 { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-XXM2G .framer-12c41tf-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-XXM2G[data-border="true"]::after, .framer-XXM2G [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-XXM2G.framer-72rtr7 { width: 810px; } .framer-XXM2G .framer-s5kkf4 { padding: 116px 0px 0px 0px; } .framer-XXM2G .framer-vxicr3 { gap: 60px; } .framer-XXM2G .framer-1mroiec { padding: 100px 0px 100px 0px; }}`,
        `@media (max-width: 809.98px) { .framer-XXM2G.framer-72rtr7 { width: 390px; } .framer-XXM2G .framer-s5kkf4 { padding: 72px 0px 0px 0px; } .framer-XXM2G .framer-vxicr3 { gap: 40px; padding: 0px 20px 0px 20px; } .framer-XXM2G .framer-1iqd30f { border-top-left-radius: 16px; border-top-right-radius: 16px; } .framer-XXM2G .framer-1mroiec { padding: 80px 0px 80px 0px; } .framer-XXM2G .framer-1poa1ob { padding: 0px 20px 0px 20px; } .framer-XXM2G .framer-omzfxi { gap: 20px; order: 0; } .framer-XXM2G .framer-1nm42gn { gap: 2px 10px; padding: 0px; }}`,
      ],
      `framer-XXM2G`
    )),
    (Q.displayName = `Home`),
    (Q.defaultProps = { height: 1836, width: 1200 }),
    x(Q, [{ explicitInter: !0, fonts: [] }, ...Ae, ...Me, ...Fe], {
      supportsExplicitInterCodegen: !0,
    }),
    (Q.loader = { load: (e, t) => (t.locale, Promise.allSettled([A(q, {}, t), A(K, {}, t)])) }),
    ($ = {
      exports: {
        Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
        queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
        default: {
          type: `reactComponent`,
          name: `FrameraugiA20Il`,
          slots: [],
          annotations: {
            framerContractVersion: `1`,
            framerComponentViewportWidth: `true`,
            framerLayoutTemplateFlowEffect: `true`,
            framerResponsiveScreen: `true`,
            framerImmutableVariables: `true`,
            framerScrollSections: `{"tw4xz0inu":{"pattern":":tw4xz0inu","name":"hero"}}`,
            framerIntrinsicHeight: `1836`,
            framerColorSyntax: `true`,
            framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"I1cn6U7kL":{"layout":["fixed","auto"]},"u7H54mk8U":{"layout":["fixed","auto"]}}}`,
            framerDisplayContentsDiv: `false`,
            framerIntrinsicWidth: `1200`,
            framerAutoSizeImages: `true`,
            framerAcceptsLayoutTemplate: `true`,
          },
        },
        __FramerMetadata__: { type: `variable` },
      },
    }));
})();
export { $ as __FramerMetadata__, Q as default, Le as queryParamNames };
//# sourceMappingURL=0Ndd7Z98ELm9Phwps9m3mjnkoorL1p5otiyQm8vsgUE.B_i2l6h3.mjs.map
