# Components

Component catalog for **The Detail Shop**. Import all components from `@ws-66a4036382ddd107e857/4a049631-ee71-5fcb-ba13-f5fc029a592f`.

### PorscheCoatingScene

```ts
import PorscheCoatingScene from "@ws-66a4036382ddd107e857/4a049631-ee71-5fcb-ba13-f5fc029a592f"
```

Use for the illustrative Porsche coating demonstration, with a progressive film covering all painted panels before the gloss and rain stages.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `playing` | boolean | `—` |
| `seek` | object | `—` |
| `onReady` | function | `—` |
| `onStage` | function | `—` |

**Examples:**

_Controlled coating demonstration_
```tsx
<PorscheCoatingScene playing={playing} seek={seek} onReady={handleReady} onStage={setStage} />
```

**Avoid:**

- Do not render outside a client-only lazy-loading boundary.
- Do not leave the illustrative film visible during gloss or water beading.
- Do not apply the coating film to glass, tires or unpainted trim.

