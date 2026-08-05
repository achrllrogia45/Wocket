import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  O as n,
  P as r,
  _ as i,
  j as a,
  l as o,
  s,
  w as c,
  y as l,
} from "./react.Dfbt0i5D.mjs";
import { S as u, a as d, r as f, t as p } from "./motion.D-y5jsTr.mjs";
import {
  A as m,
  E as h,
  G as g,
  T as _,
  ct as v,
  h as y,
  ht as b,
  k as x,
  mt as S,
  nt as C,
  o as w,
  p as T,
  rt as E,
  z as D,
} from "./framer.D59CD5Zv.mjs";
var O,
  k,
  A,
  j = e(() => {
    (g(),
      m.loadFonts([`GF;Neuton-regular`, `GF;Neuton-700`, `GF;Neuton-italic`]),
      (O = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Neuton`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Neuton`,
              url: `../../assets/fonts/UMBTrPtMoH62xUZyzYI7civlBw.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Neuton`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Neuton`,
              url: `https://fonts.gstatic.com/s/neuton/v24/UMBQrPtMoH62xUZKdK0ffwD5Drog6Q.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Neuton`,
              openType: !0,
              source: `google`,
              style: `italic`,
              uiFamilyName: `Neuton`,
              url: `https://fonts.gstatic.com/s/neuton/v24/UMBRrPtMoH62xUZCyog6UC71B6M5.woff2`,
              weight: `400`,
            },
          ],
        },
      ]),
      (k = [
        `.framer-jScJb .framer-styles-preset-y224us:not(.rich-text-wrapper), .framer-jScJb .framer-styles-preset-y224us.rich-text-wrapper h6 { --framer-font-family: "Neuton", "Neuton Placeholder", serif; --framer-font-family-bold: "Neuton", "Neuton Placeholder", serif; --framer-font-family-italic: "Neuton", "Neuton Placeholder", serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 24px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-d22c1e0e-1f77-49e2-9194-a8acf6b7c20d, #5a0808); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-jScJb .framer-styles-preset-y224us:not(.rich-text-wrapper), .framer-jScJb .framer-styles-preset-y224us.rich-text-wrapper h6 { --framer-font-family: "Neuton", "Neuton Placeholder", serif; --framer-font-family-bold: "Neuton", "Neuton Placeholder", serif; --framer-font-family-italic: "Neuton", "Neuton Placeholder", serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 23px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-d22c1e0e-1f77-49e2-9194-a8acf6b7c20d, #5a0808); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-jScJb .framer-styles-preset-y224us:not(.rich-text-wrapper), .framer-jScJb .framer-styles-preset-y224us.rich-text-wrapper h6 { --framer-font-family: "Neuton", "Neuton Placeholder", serif; --framer-font-family-bold: "Neuton", "Neuton Placeholder", serif; --framer-font-family-italic: "Neuton", "Neuton Placeholder", serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 22px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 30px; --framer-text-alignment: start; --framer-text-color: var(--token-d22c1e0e-1f77-49e2-9194-a8acf6b7c20d, #5a0808); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (A = `framer-jScJb`));
  });
function M(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G = e(() => {
    (s(),
      g(),
      p(),
      c(),
      (N = { q642gsGJo: { hover: !0 } }),
      (P = [`q642gsGJo`, `FJaE8YknE`]),
      (F = `framer-7fVMw`),
      (I = { FJaE8YknE: `framer-v-nmvcpd`, q642gsGJo: `framer-v-wvmfl8` }),
      (L = { delay: 0, duration: 0.4, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (R = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (z = ({ value: e, children: n }) => {
        let r = t(d),
          i = e ?? r.transition,
          s = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return o(d.Provider, { value: s, children: n });
      }),
      (B = { Desktop: `q642gsGJo`, Phone: `FJaE8YknE` }),
      (V = u.create(r)),
      (H = ({ height: e, hover: t, icon: n, id: r, link: i, width: a, ...o }) => ({
        ...o,
        e1bDvdy5h: i ?? o.e1bDvdy5h,
        hR0FUABTp: t ?? o.hR0FUABTp,
        LIephC601: n ??
          o.LIephC601 ?? {
            alt: `Social  Link Image`,
            pixelHeight: 24,
            pixelWidth: 24,
            src: `../../assets/images/h0Fvbb10eZio1fiWTlxlNXm0Xqg.svg`,
          },
        variant: B[o.variant] ?? o.variant ?? `q642gsGJo`,
      })),
      (U = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (W = b(
        i(function (e, t) {
          let r = n(null),
            i = t ?? r,
            a = l(),
            { activeLocale: s, setLocale: c } = v(),
            d = E(),
            {
              style: p,
              className: m,
              layoutId: h,
              variant: g,
              e1bDvdy5h: _,
              LIephC601: b,
              hR0FUABTp: w,
              ...O
            } = H(e),
            {
              baseVariant: k,
              classNames: A,
              clearLoadingGesture: j,
              gestureHandlers: B,
              gestureVariant: W,
              isLoading: G,
              setGestureState: K,
              setVariant: q,
              variants: J,
            } = S({
              cycleOrder: P,
              defaultVariant: `q642gsGJo`,
              enabledGestures: N,
              ref: i,
              variant: g,
              variantClassNames: I,
            }),
            Y = U(e, J),
            { activeVariantCallback: X, delay: Z } = C(k),
            Q = X(async (...e) => {
              if ((K({ isHovered: !0 }), w && (await w(...e)) === !1)) return !1;
            }),
            $ = x(F);
          return o(f, {
            id: h ?? a,
            children: o(V, {
              animate: J,
              initial: !1,
              children: o(z, {
                value: L,
                children: o(y, {
                  href: _,
                  motionChild: !0,
                  nodeId: `q642gsGJo`,
                  openInNewTab: !0,
                  scopeId: `W1N8P0jH9`,
                  children: o(u.a, {
                    ...O,
                    ...B,
                    "aria-label": `Social Link`,
                    className: `${x($, `framer-wvmfl8`, m, A)} framer-1aursrc`,
                    "data-framer-name": `Desktop`,
                    "data-highlight": !0,
                    layoutDependency: Y,
                    layoutId: `q642gsGJo`,
                    onMouseEnter: Q,
                    ref: i,
                    style: { ...p },
                    ...M(
                      {
                        "q642gsGJo-hover": { "data-framer-name": void 0 },
                        FJaE8YknE: { "data-framer-name": `Phone` },
                      },
                      k,
                      W
                    ),
                    children: o(T, {
                      background: {
                        alt: `Social  Link Image`,
                        fit: `fit`,
                        intrinsicHeight: 24,
                        intrinsicWidth: 24,
                        loading: D((d?.y || 0) + (0 + ((d?.height || 26) - 0 - 22) / 2)),
                        pixelHeight: 24,
                        pixelWidth: 24,
                        sizes: `22px`,
                        ...R(b),
                        positionX: `center`,
                        positionY: `center`,
                      },
                      className: `framer-1bpkwl9`,
                      "data-framer-name": `Image`,
                      fitImageDimension: `width`,
                      layoutDependency: Y,
                      layoutId: `Ic8UiTVmM`,
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-7fVMw.framer-1aursrc, .framer-7fVMw .framer-1aursrc { display: block; }`,
          `.framer-7fVMw.framer-wvmfl8 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 26px; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; text-decoration: none; width: 26px; }`,
          `.framer-7fVMw .framer-1bpkwl9 { flex: none; gap: 10px; height: 22px; overflow: hidden; position: relative; width: auto; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,
          `.framer-7fVMw.framer-v-nmvcpd.framer-wvmfl8 { cursor: unset; }`,
        ],
        `framer-7fVMw`
      )),
      (W.displayName = `Social Icon`),
      (W.defaultProps = { height: 26, width: 26 }),
      h(W, {
        variant: {
          options: [`q642gsGJo`, `FJaE8YknE`],
          optionTitles: [`Desktop`, `Phone`],
          title: `Variant`,
          type: w.Enum,
        },
        e1bDvdy5h: { title: `Link`, type: w.Link },
        LIephC601: {
          __defaultAssetReference: `data:framer/asset-reference,h0Fvbb10eZio1fiWTlxlNXm0Xqg.svg?originalFilename=facebook.svg&width=24&height=24`,
          __vekterDefault: {
            alt: `Social  Link Image`,
            assetReference: `data:framer/asset-reference,h0Fvbb10eZio1fiWTlxlNXm0Xqg.svg?originalFilename=facebook.svg&width=24&height=24`,
          },
          title: `Icon`,
          type: w.ResponsiveImage,
        },
        hR0FUABTp: { title: `Hover`, type: w.EventHandler },
      }),
      _(W, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  });
export { O as a, k as i, G as n, j as o, A as r, W as t };
//# sourceMappingURL=W1N8P0jH9.BYLPJjDW.mjs.map
