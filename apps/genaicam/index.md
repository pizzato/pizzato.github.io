---
layout: page
title: GenAICam
description: Turn a photo into a description, then turn those words into a new image, all on your iPhone.
permalink: /apps/genaicam/
app_released: true
app_icon: /assets/img/apps/genaicam-icon.webp
directory_image: /assets/img/apps/genaicam-camera.webp
parent_title: Apps
parent_url: /apps/
---

Take a picture, read how the AI describes it, and use those words to generate a different picture. GenAICam lets you follow that loop on your iPhone. Once the models are installed, you can put the phone in airplane mode and keep experimenting. Your photos and descriptions are processed on the device.

<div class="app-actions">
  <a class="app-download" href="https://apps.apple.com/app/id6751334702">Download on the App Store</a>
  <span>Free · iPhone · iOS 18.4 or later</span>
</div>

## From camera to canvas

Apple’s FastVLM turns the camera view into a written description. Try the same scene from a different angle and compare what the model notices. For the return trip from words to pictures, GenAICam supports on-device Stable Diffusion and Apple’s Image Playground on compatible devices.

<div class="app-photo-sequence">
  <figure><img src="{{ '/assets/img/apps/genaicam-camera.webp' | relative_url }}" alt="GenAICam camera view with a live description of the scene" loading="lazy"><figcaption>Capture a scene</figcaption></figure>
  <figure><img src="{{ '/assets/img/apps/genaicam-prompt.webp' | relative_url }}" alt="The short description used as an image-generation prompt" loading="lazy"><figcaption>Read the description</figcaption></figure>
  <figure><img src="{{ '/assets/img/apps/genaicam-result.webp' | relative_url }}" alt="The new image generated from the scene description" loading="lazy"><figcaption>See what it becomes</figcaption></figure>
</div>

## Open source

I built GenAICam for fun as a proof of concept with OpenAI’s Codex. The project is open source. You can explore the code and read the story of how it came together. [GenAICam on GitHub](https://github.com/pizzato/genaicam) · [Development story](https://medium.com/@pizzato/i-will-never-code-an-app-again-b262893dca8c)

## Inspiration and attributions

Masaru Mizuochi’s *Lingcam*, presented at CVPR 2025 AI Art, inspired the experiment. Apple’s FastVLM project provided the starting point for its on-device vision model. [Lingcam](https://lingcam.mizumasa.net/) · [CVPR presentation](https://thecvf-art.com/project/lingcam/) · [FastVLM paper](https://openaccess.thecvf.com/content/CVPR2025/html/Vasu_FastVLM_Efficient_Vision_Encoding_for_Vision_Language_Models_CVPR_2025_paper.html)

## Open source and Software Licenses

The project builds on Apple’s FastVLM. The repository documents its dependencies and software licences. [GenAICam README](https://github.com/pizzato/genaicam/blob/main/README.md) · [Apple’s FastVLM repository](https://github.com/apple/ml-fastvlm) · [Apple Image Playground](https://developer.apple.com/machine-learning/apple-intelligence-playground/)

## Disclaimer

This project is provided **as is**, without warranty of any kind. Use at your own risk. No guarantees are made regarding accuracy, reliability, or fitness for any purpose. By using this app, you agree that the developer is not liable for any outcomes, damages, or issues arising from its use.

## Support

For help, email [genaicam@pizzato.cc](mailto:genaicam@pizzato.cc). The [GenAICam privacy policy]({{ '/apps/genaicam/privacy/' | relative_url }}) explains how the app handles photos, descriptions and generated images.
