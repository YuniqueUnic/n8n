# iMessage for n8n (Photon)

`n8n-nodes-imessage` connects [n8n](https://n8n.io) to [Photon](https://photon.codes), so your workflows and AI agents can send and receive iMessage messages. It has the **iMessage** and **iMessage Trigger** nodes.

Add the **iMessage Trigger**, connect an **AI Agent**, and reply in the same conversation. Every Photon project comes with a shared iMessage line, so you can answer your first text in about five minutes.

- **Sign in with Photon.** There's no Meta app, bot token or phone provider to set up in n8n.
- **A trigger that sets itself up.** Activating a workflow registers its webhook with Photon. Every event is signature-checked, and duplicates are dropped.
- **Safe retries.** **Retry on Fail** never sends a message twice.
- **Built for AI agents.** The action node also works as an **AI Agent** tool.

Version 2 of the nodes uses the Photon v2 API (Photon's Beta 2.0 platform), so it needs a v2 project.

## Nodes

| Node | What it does |
| --- | --- |
| [**iMessage**](https://photon.codes/docs/beta/integrations/n8n/imessage) and **iMessage Trigger** | Send iMessages and reply in conversations, get and list messages, find contacts and conversations, and manage the contacts on your shared line. The trigger starts a workflow when an iMessage arrives, is delivered or fails. |

## Requirements

- n8n 1.123 or later, on n8n Cloud or self-hosted.
- A **Photon v2 project**, created in the [Photon v2 dashboard](https://app.beta.photon.codes). Projects on Photon v1 (Stable) work with version 1 of the nodes only: see [Workflows from earlier versions](#workflows-from-earlier-versions).
- **Self-hosted n8n only:** a public `https` address for the trigger. Set `WEBHOOK_URL` to it. For local testing, use a tunnel such as `ngrok http 5678`.

## Install

**n8n Cloud:** once n8n has verified version 2.0.0, open the nodes panel, search for **iMessage** and click **Install**.

**Self-hosted n8n:**

1. Go to **Settings** > **Community Nodes**.
2. Click **Install a community node**.
3. Enter `n8n-nodes-imessage` and click **Install**.

Without the UI, run `npm install n8n-nodes-imessage` in your n8n custom nodes folder (usually `~/.n8n/nodes`), then restart n8n.

To use the node as an AI Agent tool on self-hosted n8n, set `N8N_COMMUNITY_PACKAGES_ALLOW_TOOL_USAGE=true`.

## Connect your Photon account

The nodes use the **Photon (iMessage V2) OAuth2 API** credential. Each Photon package has its own credential, so if you install more than one package, sign in to Photon once for each.

1. In n8n, create a **Photon (iMessage V2) OAuth2 API** credential.
2. Click **Connect** and sign in to Photon. There's no client ID or secret to enter.
3. On the consent page, pick your organization, choose **All projects**, and approve.

Each node then has a **Project Name or ID** field to pick the Photon project.

## Quick start: reply to an iMessage

1. Add an **iMessage Trigger**, then pick the credential and your project.
2. Add your own number as a contact: add an **iMessage** node with **Contact** > **Add** and run it once. The output's `lineNumber` is the number to text.
3. On the trigger, click **Listen for test event**, then text `lineNumber` from your phone.
4. After the trigger, add an **iMessage** node: **Message** > **Send**, **Send To**: **This Conversation**, and type a **Message**.
5. Run it. The reply arrives on your phone. Activate the workflow to answer every text.

Shared lines can only reply to contacts who texted first, and only in direct chats. To start conversations or message groups, get a dedicated line. For the full walkthrough, including an AI Agent version, see the [iMessage guide](https://photon.codes/docs/beta/integrations/n8n/imessage).

## Workflows from earlier versions

Up to 0.3.6, this package had the Photon v1 nodes **iMessage by Photon** and **iMessage by Photon Trigger**. They are now version 1 of the **iMessage** and **iMessage Trigger** nodes, unchanged, with the same **iMessage by Photon API** credential.

- **Updating the package doesn't change your workflows.** Their nodes stay on version 1 and keep running.
- **New nodes are version 2**, the Photon v2 nodes described above, with the **Photon (iMessage V2) OAuth2 API** credential.
- To move a workflow to version 2, add the node again and remove the old one. [Migrate from v1](https://photon.codes/docs/beta/integrations/n8n/migrate-from-v1) maps every v1 action and field.

Workflows saved with 1.0.0 or 1.0.1, which were withdrawn, don't open cleanly:

- The **iMessage** node was version 2 there, so it opens as the current version 2 with a missing credential (`photonSpectrumApi`).
- The **iMessage Trigger** was version 1 there, so it opens as the 0.3.6 version 1 trigger with 1.0.x parameters and a missing credential.
- 1.0.0 also had an iMessage Typing node. It no longer exists.

Add these nodes again (they become version 2) and create the **Photon (iMessage V2) OAuth2 API** credential.

## AI Agent tools

The model learns what a tool does from its **Tool Description**. **Set Automatically** (the default) only gives the operation and node name. For a tool that sends, choose **Set Manually** and describe what the channel allows. A starting point:

| Tool | Suggested description |
| --- | --- |
| **iMessage Tool**, Send | `Sends an iMessage. To answer someone, reply in their conversation using its conversationId. To start a conversation, use a phone number in international format, such as +14155550123, or an email address. A shared line can only reply to people who texted it first, and can't message groups.` |

## Other Photon packages

- [`n8n-nodes-photon-whatsapp`](https://www.npmjs.com/package/n8n-nodes-photon-whatsapp): **WhatsApp Business** and **WhatsApp Business Trigger**
- [`n8n-nodes-photon-sms`](https://www.npmjs.com/package/n8n-nodes-photon-sms): **SMS** and **SMS Trigger**
- [`n8n-nodes-photon-telegram`](https://www.npmjs.com/package/n8n-nodes-photon-telegram): **Telegram (Photon)** and **Telegram (Photon) Trigger**
- [`n8n-nodes-photon`](https://www.npmjs.com/package/n8n-nodes-photon): **Messaging (Photon)** and **Messaging (Photon) Trigger**

## Documentation

- [iMessage guide](https://photon.codes/docs/beta/integrations/n8n/imessage)
- [Photon for n8n overview](https://photon.codes/docs/beta/integrations/n8n)

## Support

- Bugs and feature requests: [GitHub issues](https://github.com/photon-hq/n8n/issues)
- Photon account, lines and billing: [support@photon.codes](mailto:support@photon.codes)

## License

[MIT](https://github.com/photon-hq/n8n/blob/main/LICENSE)
