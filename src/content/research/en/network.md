---
title: Network-Transparent Edge Computing Infrastructure
order: 1
icon: network
summary: We study edge computing that processes traffic on the path to the cloud or host while keeping the network transparent to end devices.
---

Smart communities are increasingly becoming a reality. In these initiatives, diverse data collected by IoT devices is sent to the cloud for processing and analysis in order to provide a variety of services. Our lab focuses on edge computing, which moves part of the processing done in the cloud to the edge near the devices, and works to advance it. The core of this research is to process data on the path to the cloud while keeping communication transparent.

## Why Edge Computing Is Needed

If all processing is done in the cloud, data makes a round trip between the device and the cloud. For processing that requires real-time performance, this round trip causes delay. Processing at the edge near the devices shortens the round trip and reduces latency.

Another issue is that data containing personal information reaches the cloud unmodified. If the edge analyzes and rewrites the data before sending it, services can be provided while protecting personal information and privacy.

A further challenge is that there are enormous numbers of IoT devices and they come in many varieties. Modifying these devices one by one to add new functions is a heavy burden. We therefore aim for a system that can flexibly apply new services without changing or adding functions to existing devices. If the device side does not need to change, the many devices already in operation can continue to be used as they are.

![Service areas of a smart community and the configuration from IoT devices to the cloud](../../../../public/images/research/network/service-areas.png)

## Contract-Based Processing at the Edge and Dynamic Path Branching

To analyze and rewrite the contents of communication packets at the edge, we must first decide whose data may be handled and how far. Based on contracts with users, our lab builds an environment in which the edge can freely process packet contents, for example through anonymization or masking.

When processing concentrates at the edge, specific nodes may run short of computing resources. We therefore dynamically branch or detour data paths according to the state of computing resources in the edge domain. This lets us delegate processing transparently to appropriate nodes. Even in environments where information from multiple services and users is mixed, only the necessary data can be processed optimally and securely.

![Flow of masking, path branching, and anonymization at the edge before data is sent to the cloud](../../../../public/images/research/network/edge-path-branching.png)

## Supporting Encrypted Communication

When communication is encrypted, the edge cannot read the contents of packets. If it cannot read them, it cannot anonymize, filter, or rewrite them, and there is little point in placing processing at the edge. On the other hand, abandoning encryption, which is used for security, would compromise the safety of communication. The challenge is to achieve both processing at the edge and secure communication.

Our lab therefore builds a mechanism in which the cloud and the edge cooperate by sharing keys. With this mechanism, even for encrypted communication, the edge can securely access and decrypt IoT data. This makes it possible to anonymize personal data at the edge and to filter and rewrite data in real time while preserving the security of encrypted communication.
