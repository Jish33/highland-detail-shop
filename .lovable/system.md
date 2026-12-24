# The Detail Shop library

Use the existing dark garage theme, electric-blue action accents, condensed italic display typography, and the shipped semantic tokens. Reuse the library's components rather than duplicating their visual styles. Preserve semantic elements, labels, keyboard operation, visible focus, and accessible names for icon controls. Refer to the generated design-tokens.md and components.md references for the catalog.

## Contact coating helper

`CoatingHelper` is a reusable, callback-driven surface. Import it from the attached library barrel and supply `onAsk` and `onEnquire` from the consuming project's own server-connected implementation. The shop-specific handlers, generated model contracts and Cloud connection do not propagate through attach. Never import those excluded files or use this shop's credentials in another project.

`onAsk(messages, emit)` receives the full conversation and emits typed delta, done or error events. Call AI Gateway only on the server. Preserve all history, report incomplete output honestly, discard filtered output, and do not automatically replay generation. Answers must be grounded in the consuming business's real services; never fabricate prices, availability, warranties or bookings.

`onEnquire(enquiry)` receives explicit visitor consent, contact details and an optional transcript. Store the enquiry privately before notifying the owner. Return `{ ok, notified }` truthfully. Never return success for a simulated or unsaved submission, expose other visitors' enquiries, or claim that submitting confirms an appointment. Keep the UI usable when AI is unavailable, and do not collect contact details inside model prompts when a separate form handles them.

Use the supplied AI Elements for transcript, markdown, composer and progress rendering. Keep assistant text on the unfilled surface and user messages on the primary/primary-foreground token pair. The helper's identity uses the real shop crest. Dynamic animation spread values belong to the shimmer primitive's rendering mechanics, not the brand spacing scale; all authored helper presentation uses theme-backed utility classes.
