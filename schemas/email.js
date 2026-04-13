const z = require("zod");

const EmailSchema = z.object({
  to: z.string().email(),
  subject: z.string(),
  boyHtml: z.string(),
});

module.exports = EmailSchema;
