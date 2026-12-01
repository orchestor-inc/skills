# Quote the cost before submitting

1. For catalog image and video generation, try `orc estimate MODEL --input 'JSON' --json`. The model ID is the only positional argument. Include `model` with the same ID and all other request fields in `--input` JSON using API field names (`duration_seconds`, `num_images`, `video_url`). Estimate accepts no other request flags. Use the equivalent MCP estimate when available. The endpoint is alpha and may return `404`. For audio and dedicated operations, use the quote command or rate in the skill's cost gate.

   ```bash
   orc estimate seedance-2.5 --input '{"model":"seedance-2.5","prompt":"Clouds over a coast at dawn","duration_seconds":5,"aspect_ratio":"16:9"}' --json
   orc estimate gpt-image-2.6 --input '{"model":"gpt-image-2.6","prompt":"A red cube on white","num_images":2}' --json
   ```
2. If estimation fails, read the model's `pricing` with `orc image models get MODEL --json`, `orc video models get MODEL --json`, `orc tts models get MODEL --json`, or `orc music models get MODEL --json`, as applicable. Look under `data.model.pricing` in JSON. On MCP use the matching catalog tool. Multiply the rate by the billable image count, duration, or character count. Apply any pricing minimums, rounding, or settings-specific rates. For a rate per 1,000 characters, divide the billable character count by 1,000 before multiplying. Add the subtotals across the planned jobs. If the model catalog omits the rate, use the operation's documented rate or report that the price is unavailable and pause.
3. State the job count, unit rate, total in the workspace billing unit (USD or credits), and approximate time if known. Include separate lines for different rates. Ask for approval when required. Use `--dry-run` when it helps the user check the exact request. A request preview does not establish the price.

Wait for an explicit yes before starting a paid job. If the user already asked you to proceed or supplied a budget that covers the quote, proceed within that authorization for the current session. For exactly one explicitly requested image costing at most 2 credits, you may proceed and state the price at delivery.

In an unattended run, proceed only within a stated budget. Otherwise report the quote and stop. Track cumulative spend against the budget before each paid follow-up. Never retry a failed paid job with a different model unless the user agrees. On `402`, stop and tell the user to check available credits or workspace plan.
