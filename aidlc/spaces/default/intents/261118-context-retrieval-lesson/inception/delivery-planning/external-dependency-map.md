# External Dependency Map

A Bolt is one build pass over a piece of the work that ends in something that runs. The work is fully AI-contained except for two human steps.

| Dependency | Owner | Blocks | Lead time | If it slips |
|------------|-------|--------|-----------|-------------|
| Approval of the plan note | The person | Bolt 2 | One review session | Bolt 2 does not start. Nothing else waits. |
| Push and deploy | The person | Nothing in this plan | After the epic | The lessons stay on `aws-dlc-workflow`. |

No external API, data window or other team blocks a Bolt.
