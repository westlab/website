---
title: Data Anonymization and Privacy-Preserving Data Utilization
order: 3
icon: anonymization
summary: We study anonymization techniques that balance privacy protection and data quality so that personal data can be safely reused.
---

Big data collected in smart cities and similar settings is highly valuable for secondary use, but publishing it as is risks identifying individuals. Anonymization is a processing technique that makes it impossible to tell whose data it is while keeping the data usable for secondary purposes. Our lab studies anonymization that balances privacy protection and data utility.

## How Anonymization Works

Deleting names is not enough, because combinations of age, gender, postal code, and similar attributes can identify a person. We therefore divide the fields of a dataset into three kinds: identifiers, which can identify a person on their own; quasi-identifiers, which can identify a person when combined; and sensitive attributes, which are needed for analysis and should be kept. Identifiers are deleted, quasi-identifiers are replaced with coarser values, and sensitive attributes are left as they are. Methods include $k$-anonymization, which ensures that at least $k$ people share the same characteristics, and differential privacy, which adds noise to numerical data.

![Data before anonymization](../../../../public/images/research/anonymization/k-anonymity-before.png)

![Data after $k$-anonymization](../../../../public/images/research/anonymization/k-anonymity-after.png)

The stronger the anonymization, the less useful the data becomes, so a key challenge is controlling the balance between the two. We are also extending ideas established for structured tabular data to unstructured data such as trajectories, images, and text.

## Data Types and Processing Methods

Data that is not divided into fields, such as trajectories, images, and text, cannot be processed directly in ways such as grouping ages into "30s." We therefore start by converting the data into a form that can be anonymized.

- Trajectories: A smartphone records only a sequence of scattered points. We map these onto roads on a map and replace them with segments divided at intersections. How a person traveled between points is estimated from the history of routes many people have actually taken. This makes it possible to count people, so we can publish only the segments that at least $k$ people passed through within a given time. Roads used by only one person are not published, so individual movements cannot be traced.
- Face images: We use an image generation model to convert a face into a sequence of numbers that represents the person's likeness. Once in numerical form, faces of several people can be blended into an average face, or only the age can be changed. We divide people into groups of $k$, create the same face for each group, and paste it back into the original photo. This keeps the age and gender composition of the original while making it impossible to tell who anyone is.
- Text: Information that could lead to identification is scattered throughout the text rather than confined to particular words. For each word, we prepare in advance a ladder of progressively coarser expressions, such as "24 years old → 20s → adult," and replace each word up to the level needed. To judge how far we must go to be safe, we use a language model that measures how close texts are in meaning.

![Overview of our anonymization research](../../../../public/images/research/anonymization/overview.png)

## Acceleration with Machine Learning and Hardware

Machine learning plays a central role in converting unstructured data such as images and text into a form that can be anonymized. Converting a face into a sequence of numbers and measuring how close texts are in meaning are both possible only by learning from large amounts of data. Our lab not only incorporates such trained models into the anonymization process but also builds models that perform the anonymization itself.

In smart cities, where data flows in continuously, processing speed is also a challenge. Anonymization includes time-consuming computation, and software processing cannot finish handling incoming data before the next data arrives. For trajectory anonymization, we therefore implement the process on an FPGA, hardware whose circuits can be configured to match the processing. By running multiple operations at the same time, we achieve speeds that can support real-time services.
