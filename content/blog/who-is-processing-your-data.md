---
title: "Who Is Actually Processing Your Data at the End of the Day?"
date: 2026-12-02T09:00:00+02:00
draft: false
description: "A customer asked who really processes their data. I built a small no-cloud tool that strips personal data on your own computer, and learned why building it was the cheap part."
featured: false
upcoming: false
eventDate: 2026-12-02T09:00:00+02:00
thumbnail: "/images/blog/who-is-processing-your-data-visual-1-two-questions.png"
externalLink: "https://friendlyflare.com/resources/pii-anonymizer/"
videoEmbed: ""
ctaButton: true
ctaText: "Subscribe to my LinkedIn newsletter"
ctaLink: "https://www.linkedin.com/newsletters/become-better-ai-cybersec-7310993646709825537"
tags: ["privacy", "personal data", "AI", "GDPR", "anonymisation", "tools"]
categories: ["security"]
---

Some time ago, in the middle of an otherwise ordinary customer meeting, I got a question I did not enjoy. They wanted to know whether we were sending any personal data out to cloud providers. And then, because that was too easy to answer with a nod, they wanted it spelled out: who might actually be processing their data at the end of the day?

My answer in the room was to explain the difference between AI risk and GDPR risk. It is the right distinction, and I will come back to it. But an explanation is not the same as being able to say: for this step, nobody.

It is a fair question, and a slightly annoying one, because the honest answer is always longer than the person asking would like. It has names of companies in it. Some of those companies have their own list of companies.

I went home with it. And somewhere on the way I remembered hearing about small models built only for finding personal data, small enough to run on reasonable hardware without any serious investment in GPUs. If that was true, the step the customer was worried about did not need a cloud at all.

So I built it. That part of the story is short. The rest of this edition is about why it is short, and why that is not entirely good news.

## The question was never about AI

I have been reading the same misunderstanding for a few years now. People say "AI security" when what they mean is something much older and much more boring.

When a customer asks whether their data goes to an AI, they are rarely worried that the model will become clever and do something sinister with a payroll file. They are asking what they have always asked about any supplier. Where does the data go, who can read it there, how long does it stay, and who else is in the chain. That is a question about the processing security of a provider. It was the same question when the provider was a hosting company, a payroll bureau or a mailing tool.

Mixing the two up has a cost. If you treat it as an AI question, you answer with model cards and assurances about training. If you treat it as a processing question, you answer with a list of who touches the data, and the list either satisfies the customer or it does not.

![Two cards side by side. The first, labelled as what people say, reads "Is the AI safe?". The second, labelled as what they are asking, reads "Who processes my data?" with the provider and the providers behind it listed beneath.](/images/blog/who-is-processing-your-data-visual-1-two-questions.png)

Meanwhile, inside most organisations, the policy says "do not put personal data into cloud AI" and the employee has a contract to summarise before lunch. You know how that ends. The policy stays in the document and the contract goes into the chat window, names and all.

## The boring step in between

What was missing was not another policy. It was a step: before a document goes anywhere, the personal data in it comes out.

The tool I ended up with is one HTML file. You open it in a browser, drop in a Word file, a spreadsheet, a PDF, a text file or a CSV, and it finds the personal data and replaces it with placeholders. `<PERSON_1>` stays `<PERSON_1>` in every file you open, so a set of documents still makes sense together. Word and Excel come back as Word and Excel, with the author and company cleared from the properties as well. PDFs get black boxes.

Simple rules catch the obvious things: personal codes, e-mail addresses, IBANs, phone numbers, common first names. Load a small local model and it also finds names it has never seen, addresses and other free text.

And the part that answers the customer's question: the page tells the browser to block every network request. It could not send your file anywhere even if it tried. You do not have to take my word for it either. Open the developer tools, watch the Network tab while you work, or copy the file to a computer with no connection at all.

![A diagram of one contract reaching a cloud AI by two routes. Sent directly, the provider sees names, personal codes and IBANs. Sent through a local step with the network blocked, the provider sees only placeholders such as PERSON_1 and PERSON_2.](/images/blog/who-is-processing-your-data-visual-2-same-document-two-routes.png)

## Building it was the cheap part

Here is the uncomfortable arithmetic. The build took me about one to two hours in total. Not days. Hours. Then came the usual tail of fine-tuning and making it nicer.

A few years ago this would have been a product somebody sold. Now it is something one person makes because one customer asked one question. I think that is wonderful, and I also think it creates a new kind of waste.

I have built a fair number of small tools over the years. Most of them had a short and quiet life. They solved the problem of the week, nobody else knew they existed, the problem moved on, and the tool was deprecated without a funeral. When building costs almost nothing, we all build, and we all build the same things, separately, and then we all quietly stop maintaining them.

So the cost has not disappeared. It has moved from making the tool to keeping it alive, and to the duplication of everybody making their own.

The only way I know to make a small tool live longer is to let other people use it. That is the real reason this one is public and free, with no account. If it is useful to you, it survives. If it is not, at least I find out quickly. Consider it a giveaway from the things we do anyway.

## Where the tool does not save you

Now the limits, because they matter more than the features.

Automated anonymisation misses things. Unusual names, handwriting and scanned PDF pages without a text layer are the usual gaps. Every file needs a human look before it is shared, and I know that this is exactly the step people will want to skip.

Removing names is also not the same as being anonymous in the GDPR sense. A job title, a date and a town can still point to one person. The tool makes a document much safer to send. It does not make it nobody's data.

The model needs a one-time setup with a few commands in a terminal. I am aware that this sentence alone will lose some readers. The rules work without it, the names it has never seen do not.

And the honest one: this could easily be one more tool on my own pile of short-lived ones. Publishing it improves the odds. It does not change the pattern.

## What to do with this on Monday

None of this needs a budget, and only one item needs my tool.

**Answer the customer's question before they ask it.** For each place where personal data meets an AI feature in your organisation, write down who processes it: the provider, and the providers behind the provider. If you cannot finish the list, that is your finding.

**Separate the two questions.** Next time somebody raises "AI security", ask which one they mean: how the model behaves, or who processes the data. You will usually discover it is the second, and that you already have a process for it called supplier assessment.

**Put a step where the policy is.** Pick one team that regularly feeds documents to a cloud AI and give them a way to strip personal data first. Mine is at friendlyflare.com/resources/pii-anonymizer, and anything that runs locally will do.

**Check the claim yourself.** Whatever tool you choose, open the browser's Network tab or pull the cable, and watch what it does. "Nothing leaves your machine" is a statement you can test in two minutes, so test it.

**Before you build your own, decide who keeps it.** Building will take you an afternoon. Write down the name of the person who will still be fixing it in a year. If there is no name, use somebody else's tool, or give yours away so that it gets users.

The customer's question was a good one, and I have a better answer now than I had in that meeting. For one step at least, the answer to "who is processing your data at the end of the day?" is: your own computer, and you can watch it not talking to anyone.

Whether the tool will still be around when you read this in a year is, as usual, the harder question.

Disclaimer: I work at PEAK DEFENCE, where we also build FriendlyFlare, and the anonymiser lives on its website. It is free, it needs no account and it sends us nothing, which also means I will only learn whether anyone uses it if you tell me.
