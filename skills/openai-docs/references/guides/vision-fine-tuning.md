# Vision fine-tuning

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

The [self-serve fine-tuning API and
  dashboard](https://developers.openai.com/api/docs/deprecations.md#update-to-openais-self-serve-fine-tuning)
  shut down on December 15, 2026. You can continue to [use existing fine-tuned
  models](https://developers.openai.com/api/docs/guides/supervised-fine-tuning.md#try-using-your-fine-tuned-model)
  for inference until their base models shut down.

`gpt-4o-2024-08-06` and its fine-tuned versions shut down on [January 14, 2027](https://developers.openai.com/api/docs/deprecations.md#2026-10-14-gpt-4-series-model-deprecations). Learn how to [send images to another model](https://developers.openai.com/api/docs/guides/images-vision.md).



<a id="archive"></a>



## Archived vision fine-tuning workflow



The examples below show the image format used for past training jobs.

<table>
<tbody>
<tr>
<th>How it works</th>
<th>Best for</th>
<th>Use with</th>
</tr>

<tr>
<td>
Provide image inputs for supervised fine-tuning to improve the model's understanding of image inputs.
</td>
<td>
- Image classification
- Correcting failures in instruction following for complex prompts
</td>
<td>
`gpt-4o-2024-08-06`
</td>
</tr>
</tbody>
</table>

## Data format

Just as you can [send one or many image inputs and create model responses based on them](https://developers.openai.com/api/docs/guides/images-vision.md), you can include those same message types within your JSONL training data files. Images can be provided either as HTTP URLs or data URLs containing Base64-encoded images.

Here's an example of an image message on a line of your JSONL file. Below, the JSON object is expanded for readability, but typically this JSON would appear on a single line in your data file:

```json
{
  "messages": [
    {
      "role": "system",
      "content": "You are an assistant that identifies and describes artworks."
    },
    {
      "role": "user",
      "content": "Describe this artwork."
    },
    {
      "role": "user",
      "content": [
        {
          "type": "image_url",
          "image_url": {
            "url": "https://api.nga.gov/iiif/a2e6da57-3cd1-4235-b20e-95dcaefed6c8/full/!800,800/0/default.jpg"
          }
        }
      ]
    },
    {
      "role": "assistant",
      "content": "This appears to be a traditional painted artwork with a central human subject."
    }
  ]
}
```

Uploading training data for vision fine-tuning follows the [same process described here](https://developers.openai.com/api/docs/guides/supervised-fine-tuning.md).

## Image data requirements

#### Size

- Your training file can contain a maximum of 50,000 examples that contain images (not including text examples).
- Each example can have at most 10 images.
- Each image can be at most 10 MB.

#### Format

- Images must be JPEG, PNG, or WEBP format.
- Your images must be in the RGB or RGBA image mode.
- You cannot include images as output from messages with the `assistant` role.

#### Content moderation policy

We scan your images before training to ensure that they comply with our usage policy. This may introduce latency in file validation before fine-tuning begins.

Images containing the following will be excluded from your dataset and not used for training:

- People
- Faces
- Children
- CAPTCHAs

#### What to do if your images get skipped

Your images can get skipped during training for the following reasons:

- **contains CAPTCHAs**, **contains people**, **contains faces**, **contains children**
  - Remove the image. For now, we cannot fine-tune models with images containing these entities.
- **inaccessible URL**
  - Ensure that the image URL is publicly accessible.
- **image too large**
  - Please ensure that your images fall within our [dataset size limits](#size).
- **invalid image format**
  - Please ensure that your images fall within our [dataset format](#format).

## Best practices

#### Reducing training cost

If you set the `detail` parameter for an image to `low`, the image is resized to 512 by 512 pixels and is only represented by 85 tokens regardless of its size. This will reduce the cost of training. [See here for more information.](https://developers.openai.com/api/docs/guides/images-vision.md#low-or-high-fidelity-image-understanding)

```json
{
  "type": "image_url",
  "image_url": {
    "url": "https://api.nga.gov/iiif/a2e6da57-3cd1-4235-b20e-95dcaefed6c8/full/!800,800/0/default.jpg",
    "detail": "low"
  }
}
```

#### Control image quality

To control the fidelity of image understanding, set the `detail` parameter of `image_url` to `low`, `high`, or `auto` for each image. This will also affect the number of tokens per image that the model sees during training time, and will affect the cost of training. [See here for more information](https://developers.openai.com/api/docs/guides/images-vision.md#low-or-high-fidelity-image-understanding).