# Paper Pages

Paper pages allow people to find artifacts related to a paper such as models, datasets and apps/demos (Spaces). Paper pages also enable the community to discuss about the paper.

<div class="flex justify-center">

</div>

## Linking a Paper to a model, dataset or Space

If the repository card (`README.md`) includes a link to a Paper page (either on HF or an arXiv abstract/PDF), the Hugging Face Hub will extract the arXiv ID and link the paper to the repository.

On model and dataset pages, up to five linked papers are listed in the right sidebar:

<div class="flex justify-center">
[Papers for victor/Flash-8B-GGUF section in the right sidebar of a model page, listing two linked papers with their arXiv ID, publication date and upvotes]
[Papers for victor/Flash-8B-GGUF section in the right sidebar of a model page, listing two linked papers with their arXiv ID, publication date and upvotes]
</div>

Models and datasets also get an `arxiv:<PAPER ID>` tag. Clicking on it lets you:

* Visit the Paper page.
* Filter for other repositories of the same type on the Hub that cite the same paper.

<div class="flex justify-center">
[arxiv:2609.19969 tag on a model page, expanded to show the paper title, View paper page and List models citing this paper]
[arxiv:2609.19969 tag on a model page, expanded to show the paper title, View paper page and List models citing this paper]
</div>

## Claiming authorship to a Paper

The Hub will attempt to automatically match paper to users based on their email.

<div class="flex justify-center">

</div>

If your paper is not linked to your account, you can click in your name in the corresponding Paper page and click "claim authorship". This will automatically re-direct to your paper settings where you can confirm the request. The admin team will validate your request soon. Once confirmed, the Paper page will show as verified.

<div class="flex justify-center">

</div>

If you don't have any papers on Hugging Face yet, you can index your first one as explained [here](#can-i-have-a-paper-page-even-if-i-have-no-modeldatasetspace). Once available, you can claim authorship.

## Frequently Asked Questions

### Can I control which Paper pages show in my profile?

Yes! You can visit your Papers in [settings](https://huggingface.co/settings/papers), where you will see a list of verified papers. There, you can click the "Show on profile" checkbox to hide/show it in your profile.

### Can I edit the media of a paper submitted to Daily Papers?

Yes. If you are an author of the paper or the person who submitted it to [Daily Papers](https://huggingface.co/papers), you can click "Edit media" (or "Add media" if the paper has none yet) on the Paper page. From there, you can upload new images or videos, remove existing ones, and drag to reorder them. The first video or GIF is used as the paper's cover in the Daily Papers feed and is marked with a "Feed preview" badge. Click "Save" to apply your changes.

### Do you support ACL anthology?

We're starting with arXiv as it accounts for 95% of the paper URLs Hugging Face users have linked in their repos organically. We'll check how this evolves and potentially extend to other paper hosts in the future.

### Can I have a Paper page even if I have no model/dataset/Space?

Yes. You can go to [the main Papers page](https://huggingface.co/papers), click search and write the name of the paper or the full arXiv ID. If the paper does not exist, you will get an option to index it. You can also just visit the page `hf.co/papers/xxxx.yyyyy` replacing with the arXiv ID of the paper you wish to index.
