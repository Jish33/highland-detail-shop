import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./coating-helper";

export const sendCoatingEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { submitCoatingEnquiry } = await import("./coating-enquiry.server");
    return submitCoatingEnquiry(data);
  });
