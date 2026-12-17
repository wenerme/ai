---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bfl.ml/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Credits & Billing

> Add credits, track usage, and handle billing for your organization

## Understanding Credits

> [!NOTE]
>
> Credits are managed at the **organization level** and shared across all projects. All team members draw from the same credit pool, while usage is tracked per project so you can see which projects consume the most.

## Adding Credits

**1. Log in to your dashboard**

Go to [dashboard.bfl.ai](https://dashboard.bfl.ai) and sign in

**2. Navigate to Credits**

In your organization sidebar, go to **API → Credits**

**3. Select credit amount**

Click **Add Credits** and choose the amount you want to purchase

**4. Complete payment**

You'll be redirected to Stripe to complete your payment securely. Credits are available immediately.

> [!TIP]
>
> Check our [Pricing](../quick_start/pricing.md) page for the latest pricing for each model.

![Add credits button in dashboard](https://cdn.sanity.io/images/2gpum2i6/production/b54ba89a056e4dfca58796c31cd1b20b74b44777-533x262.jpg)

Click Add Credits to get started

## Auto Top-Up

Instead of adding credits by hand, you can recharge your balance automatically. Whenever your balance falls below a threshold you set, your saved card is charged to bring it back up to a target amount, so running jobs never fail because credits ran out.

**1. Save a payment method**

Auto top-up charges your default card. Add one on the **Credits** page if you haven't already.

**2. Turn on Automatic top-up**

On the **Auto top-up** card, switch on **Automatic top-up**.

**3. Set your threshold and target**

* **When balance falls below (\$)**: the balance that triggers a recharge. Minimum \$5.
* **Recharge balance to (\$)**: the balance after a recharge. Must be at least \$10 above the threshold.

**4. Confirm**

Click **Enable auto top-up** and confirm. If your balance is already below the threshold, a recharge runs right away.

Automatic recharges appear in your **Purchase History** tagged as **Auto top-up**, with invoices like any other purchase.

> [!NOTE]
>
> If an automatic charge fails, auto top-up switches itself off and the Credits page shows a warning. Update your payment method, then re-enable it.

## Payment & Billing

> [card] Payment Methods
>
> We accept all major credit cards through Stripe.

> [card] Invoices
>
> Go to **API → Credits**, find your purchase in **Purchase History**, and click **View Invoice**.

![Stripe payment interface](https://cdn.sanity.io/images/2gpum2i6/production/a323475c53f1aa50ef9a52e9bdaa8998d5084ed1-948x913.jpg)

Stripe payment interface

## Track Your Usage

Monitor your API consumption at the organization or project level:

> [tab] Organization Usage
>
> See total consumption across all projects at **API → Usage** in your organization view:
>
> > [card] Credit Balance
> >
> > Your current available credits
>
> > [card] Aggregated Usage
> >
> > Total consumption across all projects
>
> > [card] Model Breakdown
> >
> > Cost breakdown per model

> [tab] Project Usage
>
> Drill down into individual project usage at **API → Usage** within each project:
>
> > [card] Project Consumption
> >
> > Credits used by this specific project
>
> > [card] Requests by Endpoint
> >
> > See which endpoints are used most
>
> > [card] Usage Patterns
> >
> > Daily and hourly usage trends
>
> > [card] Model Costs
> >
> > Cost breakdown per model

![Usage dashboard](https://cdn.sanity.io/images/2gpum2i6/production/f4ef44bc8fa0115570e6755e3c6f7bb11461db95-772x1239.png)

Monitor your API usage

## Transferring Credits

> [!NOTE]
>
> Organization administrators can transfer credits between organizations they manage. This is useful when consolidating credits, moving credits before deleting an organization, or reallocating budget between teams.

To transfer credits, go to your organization settings or contact support.

## Activity Log

> [!NOTE]
>
> Track all billing and credit-related activities in your organization's **Activity Log**: credit purchases, credit transfers, and member changes that affect billing access. This provides a complete audit trail for compliance and accounting.

## Next Steps

> [card] [Organizations & Projects](https://docs.bfl.ml/account_management/organizations_projects.md)
>
> Learn more about structuring your workspace

> [card] [Team Management](https://docs.bfl.ml/account_management/team_management.md)
>
> Invite members and manage roles


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
