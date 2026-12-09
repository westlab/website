---
title: Machine Learning and Federated Learning
order: 4
icon: ai
summary: We study memory-efficient, high-performance machine learning methods that work under real-world constraints, such as the limited computing resources of edge devices and the demands of medical and air-conditioning settings.
---

Our lab uses deep learning to solve problems in a wide range of fields, with the goal of realizing efficient AI technology that works in the real world. In practice, devices have limited memory and computing power, personal data must be handled with care, and performance varies from device to device, so higher accuracy alone is not enough. We therefore develop methods that take these constraints as a starting point.

## Lightweight Models for the Edge

On edge devices with small memory, processing is slowed not only by the neural network computation but also by the cost of transferring weights for every inference. As long as the whole model runs regardless of the input, this burden is unavoidable.

To address this, we developed Sigma-Branch, which restructures a trained model into a binary tree consisting of a shared backbone, hierarchical routers, and multiple specialized leaves. It assigns weights to each branch based on activation values and executes only one path from the root to a leaf for each input. The model keeps all of its parameters, but the number of effective parameters used in a single inference goes down.

![Hierarchical single-path structure of Sigma-Branch Net](../../../../public/images/research/ai/sigma-branch-hierarchical-single-path.png)

As a result, we reduced the effective parameters used per inference by 58–60%. In both image recognition and 3D point cloud recognition, the drop in accuracy stayed within 1.72 percentage points.

## Estimating Indoor Temperature Distribution

To balance comfort and energy savings in air conditioning, we need to know the temperature of the whole room, including the places where people are. However, fixed sensors leave some locations unmeasured, and computational fluid dynamics (CFD) simulations are costly to run.

We therefore developed AST-Model, which builds positional encoding and an attention mechanism into a fully connected neural network. Its inputs are temperature, time, and 3D coordinates collected from 136 sensors at 2-second intervals. From the changes over the past 10 minutes, it estimates the temperature distribution, including locations without sensors.

![Final structure of AST-Model](../../../../public/images/research/ai/ast-model-final-structure.png)

The mean absolute error was 0.15°C, and accuracy holds up even with fewer sensors or limited training data. On an edge device, inference takes about 3.17 milliseconds per sample, so we expect the model to be applicable to real-time air-conditioning control.

## Anonymizing Medical Records

Free-text electronic medical records contain information that can identify patients. To use them in research, we must protect privacy while preserving the usefulness of the data.

We divided anonymization into two stages. First, a BERT-based model or a large language model detects sensitive information such as names, ages, and addresses. Next, $k$-anonymization that takes into account the hierarchical relationships of numerical and categorical attributes generalizes the information that could lead to identification.

![Overview of the proposed two-stage anonymization framework](../../../../public/images/research/ai/two-stage-anonymization-framework.png)

In detecting sensitive information, the F1 score exceeded 95% for the large language model and was about 90% for the BERT-based model. For anonymization, a rule-based method kept information loss low. The framework also supports lightweight additional training with LoRA and local execution, so users can choose the balance of accuracy, privacy, and computing resources that suits their environment.

## Efficient Distributed Learning

In distributed learning, where devices with different performance levels learn cooperatively, slow devices (stragglers) hold up synchronization for everyone. With conventional methods, excluding a slow device also means that useful data held only by that device can no longer be used for training.

We therefore studied a method that dynamically migrates data from stragglers to fast devices within a trusted zone where data sharing is permitted. It calculates a learning difficulty index (LDI) from the loss gradient and sudden increases in loss, and prioritizes migrating the batches that contribute most to learning.

![Overview of the experimental setup and the client groups that can migrate data](../../../../public/images/research/ai/experimental-setup-data-migration-clients.png)

In an evaluation on FEMNIST, training finished in 44.99% of the time FedAvg required, and the average accuracy improved by 1.23 percentage points. Even in environments with fluctuating load, training was about 3.2 times faster. This improves learning efficiency without discarding data from slow devices.
