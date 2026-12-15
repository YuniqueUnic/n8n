# Photon Messaging for n8n

`n8n-nodes-photon` connects [n8n](https://n8n.io) to [Photon](https://photon.codes), so your workflows and AI agents can send and receive iMessage, WhatsApp Business, SMS and Telegram messages. It has the **Messaging (Photon)** and **Messaging (Photon) Trigger** nodes.

One node for every channel, so one workflow or AI agent can answer on all of them. The trigger listens to the lines you pick on one channel; add one trigger per channel.

- **Sign in with Photon.** There's no Meta app, bot token or phone provider to set up in n8n.
- **A trigger that sets itself up.** Activating a workflow registers its webhook with Photon. Every event is signature-checked, and duplicates are dropped.
- **Safe retries.** **Retry on Fail** never sends a message twice.
- **Built for AI agents.** The action node also works as an **AI Agent** tool.

The nodes use the Photon v2 API (Photon's Beta 2.0 platform), so they need a v2 project.

## Nodes

| Node | What it does |
| --- | --- |
| [**Messaging (Photon)**](https://photon.codes/docs/beta/integrations/n8n/messaging) and trigger | Every channel in one node, so one workflow or AI agent can answer on all of them. |

## Requirements

- n8n 1.123 or later, on n8n Cloud or self-hosted.
- A **Photon v2 project**, created in the [Photon v2 dashboard](https://app.beta.photon.codes). Projects on Photon v1 (Stable) don't work with these nodes. If your workflows use `n8n-nodes-imessage` 0.3.x or `n8n-nodes-spectrum`, see [Migrate from v1](https://photon.codes/docs/beta/integrations/n8n/migrate-from-v1).
- **Self-hosted n8n only:** a public `https` address for the trigger. Set `WEBHOOK_URL` to it. For local testing, use a tunnel such as `ngrok http 5678`.

## Install

**n8n Cloud:** once n8n has verified version 2.0.0, open the nodes panel, search for **Messaging** and click **Install**.

**Self-hosted n8n:**

1. Go to **Settings** > **Community Nodes**.
2. Click **Install a community node**.
3. Enter `n8n-nodes-photon` and click **Install**.

Without the UI, run `npm install n8n-nodes-photon` in your n8n custom nodes folder (usually `~/.n8n/nodes`), then restart n8n.

To use the node as an AI Agent tool on self-hosted n8n, set `N8N_COMMUNITY_PACKAGES_ALLOW_TOOL_USAGE=true`.

## Connect your Photon account

The nodes use the **Photon OAuth2 API** credential. Credentials you made with 0.1.x keep working. Each Photon package has its own credential, so if you install more than one package, sign in to Photon once for each.

1. In n8n, create a **Photon OAuth2 API** credential.
2. Click **Connect** and sign in to Photon. There's no client ID or secret to enter.
3. On the consent page, pick your organization, choose **All projects**, and approve.

Each node then has a **Project Name or ID** field to pick the Photon project.

## Upgrading from 0.1.x

Up to 0.1.x, this package also had the iMessage, WhatsApp Business, SMS and Telegram (Photon) nodes. n8n allows one node and one trigger per package, so from 2.0.0 each of them is in its own package. Updating to 2.0.0 removes those nodes from this package.

The node types changed (for example, `n8n-nodes-photon.photonImessage` became `n8n-nodes-photon-imessage.photonImessage`), so these nodes must be replaced with the new ones either way. Updating to 2.0.0 removes them, and workflows that use them stop working until each node is replaced.

You can install the new packages next to 0.1.x, because their credential types differ. Install the ones you need:

| If your workflows use | Install first |
| --- | --- |
| iMessage | `n8n-nodes-photon-imessage` |
| WhatsApp Business | `n8n-nodes-photon-whatsapp` |
| SMS | `n8n-nodes-photon-sms` |
| Telegram (Photon) | `n8n-nodes-photon-telegram` |

Then rebuild your workflows with the new nodes, and create the credential each package needs (for example **Photon (iMessage) OAuth2 API**). When they work, update `n8n-nodes-photon`. Your 0.1.x **Photon OAuth2 API** credential still works for this package.

**Messaging (Photon) nodes and triggers keep working.** The **Messaging (Photon) Trigger** is now versioned:

- **Version 1** is the 0.1.x trigger, unchanged. It has an optional **Channels** filter, and an empty filter means every channel. Existing workflows keep running on it.
- **Version 2** has a required **Channel** (one per trigger) and required **Lines**: the project's own lines on that channel. Shared lines can't be chosen. Activation fails if a chosen line isn't on that channel or was removed. To listen to a shared iMessage line, use the **iMessage Trigger**.

New triggers are version 2. To move a workflow to version 2, add the trigger again, and add one trigger per channel if the workflow answered several. If the workflow references the trigger by name (`$('Messaging (Photon) Trigger')`), connect all triggers to one No Operation node and reference that node instead.

## AI Agent tools

The model learns what a tool does from its **Tool Description**. **Set Automatically** (the default) only gives the operation and node name. For a tool that sends, choose **Set Manually** and describe what the channel allows. A starting point:

| Tool | Suggested description |
| --- | --- |
| **Messaging (Photon) Tool**, Send | `Sends a message. To answer someone, reply in their conversation using its conversationId: the reply goes out on that conversation's channel. To start a conversation, set channel to imessage, whatsapp_business or sms and use a phone number in international format, such as +14155550123. Telegram can only reply. WhatsApp only allows messages within 24 hours of the contact's last message. An iMessage shared line can only reply to people who texted it first.` |

## Other Photon packages

- [`n8n-nodes-photon-imessage`](https://www.npmjs.com/package/n8n-nodes-photon-imessage): **iMessage** and **iMessage Trigger**
- [`n8n-nodes-photon-whatsapp`](https://www.npmjs.com/package/n8n-nodes-photon-whatsapp): **WhatsApp Business** and **WhatsApp Business Trigger**
- [`n8n-nodes-photon-sms`](https://www.npmjs.com/package/n8n-nodes-photon-sms): **SMS** and **SMS Trigger**
- [`n8n-nodes-photon-telegram`](https://www.npmjs.com/package/n8n-nodes-photon-telegram): **Telegram (Photon)** and **Telegram (Photon) Trigger**

## Documentation

- [Messaging (Photon) guide](https://photon.codes/docs/beta/integrations/n8n/messaging)
- [Photon for n8n overview](https://photon.codes/docs/beta/integrations/n8n)

## Support

- Bugs and feature requests: [GitHub issues](https://github.com/photon-hq/n8n/issues)
- Photon account, lines and billing: [support@photon.codes](mailto:support@photon.codes)

## License

[MIT](https://github.com/photon-hq/n8n/blob/main/LICENSE)
