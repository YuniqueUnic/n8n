# SMS for n8n (Photon)

`n8n-nodes-photon-sms` connects [n8n](https://n8n.io) to [Photon](https://photon.codes), so your workflows and AI agents can send and receive SMS messages. It has the **SMS** and **SMS Trigger** nodes.

Send texts and MMS from your Photon US numbers, and start a workflow when a text arrives.

- **Sign in with Photon.** There's no Meta app, bot token or phone provider to set up in n8n.
- **A trigger that sets itself up.** Activating a workflow registers its webhook with Photon. Every event is signature-checked, and duplicates are dropped.
- **Safe retries.** **Retry on Fail** never sends a message twice.
- **Built for AI agents.** The action node also works as an **AI Agent** tool.

The nodes use the Photon v2 API (Photon's Beta 2.0 platform), so they need a v2 project.

## Nodes

| Node | What it does |
| --- | --- |
| [**SMS**](https://photon.codes/docs/beta/integrations/n8n/sms) and trigger | Send texts and MMS from US numbers, for example as a fallback when iMessage can't be delivered. |

## Requirements

- n8n 1.123 or later, on n8n Cloud or self-hosted.
- A **Photon v2 project**, created in the [Photon v2 dashboard](https://app.beta.photon.codes). Projects on Photon v1 (Stable) don't work with these nodes. If your workflows use `n8n-nodes-imessage` 0.3.x or `n8n-nodes-spectrum`, see [Migrate from v1](https://photon.codes/docs/beta/integrations/n8n/migrate-from-v1).
- **Self-hosted n8n only:** a public `https` address for the trigger. Set `WEBHOOK_URL` to it. For local testing, use a tunnel such as `ngrok http 5678`.

## Install

**n8n Cloud:** once n8n has verified version 2.0.0, open the nodes panel, search for **SMS** and click **Install**.

**Self-hosted n8n:**

1. Go to **Settings** > **Community Nodes**.
2. Click **Install a community node**.
3. Enter `n8n-nodes-photon-sms` and click **Install**.

Without the UI, run `npm install n8n-nodes-photon-sms` in your n8n custom nodes folder (usually `~/.n8n/nodes`), then restart n8n.

To use the node as an AI Agent tool on self-hosted n8n, set `N8N_COMMUNITY_PACKAGES_ALLOW_TOOL_USAGE=true`.

## Connect your Photon account

The nodes use the **Photon (SMS) OAuth2 API** credential. Each Photon package has its own credential, so if you install more than one package, sign in to Photon once for each.

1. In n8n, create a **Photon (SMS) OAuth2 API** credential.
2. Click **Connect** and sign in to Photon. There's no client ID or secret to enter.
3. On the consent page, pick your organization, choose **All projects**, and approve.

Each node then has a **Project Name or ID** field to pick the Photon project.

## AI Agent tools

The model learns what a tool does from its **Tool Description**. **Set Automatically** (the default) only gives the operation and node name. For a tool that sends, choose **Set Manually** and describe what the channel allows. A starting point:

| Tool | Suggested description |
| --- | --- |
| **SMS Tool**, Send | `Sends an SMS. To answer someone, reply in their conversation using its conversationId. To start a conversation, use a US phone number in international format, such as +14155550123.` |

## Other Photon packages

- [`n8n-nodes-photon-imessage`](https://www.npmjs.com/package/n8n-nodes-photon-imessage): **iMessage** and **iMessage Trigger**
- [`n8n-nodes-photon-whatsapp`](https://www.npmjs.com/package/n8n-nodes-photon-whatsapp): **WhatsApp Business** and **WhatsApp Business Trigger**
- [`n8n-nodes-photon-telegram`](https://www.npmjs.com/package/n8n-nodes-photon-telegram): **Telegram (Photon)** and **Telegram (Photon) Trigger**
- [`n8n-nodes-photon`](https://www.npmjs.com/package/n8n-nodes-photon): **Messaging (Photon)** and **Messaging (Photon) Trigger**

## Documentation

- [SMS guide](https://photon.codes/docs/beta/integrations/n8n/sms)
- [Photon for n8n overview](https://photon.codes/docs/beta/integrations/n8n)

## Support

- Bugs and feature requests: [GitHub issues](https://github.com/photon-hq/n8n/issues)
- Photon account, lines and billing: [support@photon.codes](mailto:support@photon.codes)

## License

[MIT](https://github.com/photon-hq/n8n/blob/main/LICENSE)
