---
title: "Licensing"
date: 2021-12-18T11:10:36+08:00
draft: false
language: en
description: Bliss OS brings the best of what Android has to offer to your projects.
---

Bliss OS inherits the same Apache v2 licensing that AOSP uses for most of the components, while many of the other components like Android-Generic Project use GPL-2.0 license.
For product use, we do not include proprietary components like Google Apps, Native-Bridge, and widevine. Some features and toolkits like our rebranding toolkit would require additional licensing to be obtained by the customer. 

[AOSP Licenses](https://source.android.com/docs/setup/about/licenses) - [Bliss OS License](https://github.com/BlissRoms-x86/manifest/blob/arcadia-x86/License) - [Bliss ROM License](https://github.com/BlissRoms/platform_manifest/blob/typhoon/LICENSE) - [Android-Generic Project License](https://github.com/android-generic/vendor_ag/blob/unified/LICENSE.md) - [Boringdroid License](https://github.com/boringdroid/boringdroid/blob/master/LICENSE)

For Bliss OS source, we do catalog all the repos used and their licenses. You can view that [here](https://github.com/BlissRoms-x86/oss-licenses).

---

# FAQ

## Is Bliss OS suitable for individuals?

Yes, Bliss OS public releases are designed to be used as a daily replacement for Windows, ChromeOS, Mac OS or Linux and work is consistently being done to improve the User Experience.

We offer users multiple types of builds to help fit their needs:
- Gapps Builds: Comes with Google Play Store, Widevine and ARM compatibility layer options
- FOSS Builds: Comes with open-source alternatives for Google Play Store and media alternatives. 
- Vanilla Builds: Comes with no added apps and services. Basic media support. 

## Does Bliss OS include proprietary software?

Yes. Our GMS/Gapps releases include proprietary software, and are intended for individuals only, while our FOSS and Vanilla builds might include some proprietary parts as well. 

Proprietary redistributables in all Bliss OS public builds: 
- linux-firmware blobs 
- Proprietary linux drivers (broadcom-wl for example) 
- some media codecs (for decoding H.264/HEVC) 
- ARM Translation Library (Houdini or libndk-translation) 
- Widevine L3 

Extra proprietary redistributables in BlissOS Gapps builds include Google Play Serivces & Google Play Store.

## Is Bliss OS suitable for companies?

Yes, but not all builds. We produce minimal vanilla and FOSS Bliss OS, and Bliss-Bass (bare-bones with added configurability options), and AOSP builds with basic x86/x86_64 PC hardware support. Both the AOSP and Bliss-Bass builds come with no proprietary software included, and those are available to test with. While those builds are very basic, they do include much of what would be needed to base a product off of. If your product requires no additional changes on top of what is released to the public, then you are free to use it at no cost.
If your product requires Google Apps, ARM/ARM64 Native-Bridge, or Widevine, due to licensing restrictions, we suggest that you [reach out](mailto:social@blissos.org?subject=Development%20Contract%20Inquiry) and we can help you look into alternative options using open-source solutions. 

You can find our production ready test builds:

[AOSP bare-bones test builds](https://sourceforge.net/projects/blissos-dev/files/Android-Generic/PC/aosp/)

[Bliss-Bass test builds](https://sourceforge.net/projects/blissos-dev/files/BlissBass/)

## Can my company use Bliss OS with Gapps as-is?

No. The Bliss OS versions that include Google Play Store, native-bridge, or widevine are not fit for commercial use or meant to be included in products as they contain proprietary features and services that typically require per-product licensing through Google, Intel, or others. We do however release public Vanilla and FOSS (bare-bones) builds that do not contain any proprietary resources.

Most of those proprietary licenses are not eligible for use in generic operating-system setups. Some require the device to pass certification programs that is only meant for single device certifications. 

## Can my company use Bliss OS source-code in a product?

Yes, This applies to Android-PC (AOSP), Bliss OS, Bliss OS Go or Bliss Bass sources. If you are an individual developer, a startup, or represent some other business enterprise and you are interested in using our sources, the open-source licenses we maintain allow you to use the source at no cost as long as you use it: 

- A) as-is.
- B) you contribute any changes made back to the source.
- C) produce the full source to the public independently. 

If you would like to use our source and make changes to it that you do not plan on releasing as open-source, we request you contact us to work out a per-device licensing agreement and/or setup a [development contract](mailto:social@blissos.org?subject=Development%20Contract%20Inquiry) for branding, optimizations and specific needs.

## Does my company have to release any changes made to the collective source code of Bliss OS?

This all depends on where the changes in the source were made, as many repos in the project retain a different OSS Licenses, there are different requirements per repo. If you are unsure if your company needs to release the source for any of the changes made, please feel free to contact us.

Another thing to pay attention to is if the tools being used require the end product or alterations to be released. Some Apache 2.0 licensed projects allow for that requirement to be made. Some versions of Android-Generic Project also have similar licensing requirements. We have put together a toolkit to help identify these types of licenses within the source. You can find that [here](https://github.com/android-generic/agpm-auto-oss-license-documentation).

--- 

# Licensing Questions?

We try to offer a wide variety of licensing options that cater to organizations of all sizes.
If you are not sure if you need a license, or just have some questions on our licensing options, please feel free to contact us. We love helping out others find the best way to contribute back to the source.