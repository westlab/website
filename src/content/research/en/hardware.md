---
title: FPGA-Based Hardware Acceleration for AI and Signal Processing
order: 2
icon: hardware
summary: We realize the low-latency, low-power processing required at the edge by implementing it in hardware with FPGAs.
---

An FPGA is a device whose circuit configuration can be changed after manufacturing. CPUs are highly versatile and ASICs excel in processing performance and power efficiency, and FPGAs sit in between. They are better suited to parallel processing than CPUs and more flexible than ASICs, which is why they are attracting attention as hardware accelerators at the edge. Our lab aims to realize the low-latency, low-power processing required at the edge by implementing it in hardware with FPGAs, and we study how to use FPGAs inside networks. Our targets began with anonymizing personal data and have recently expanded to AI inference.

## Using FPGAs Inside the Network

Making a circuit fast is not enough to make FPGAs usable inside a network. For example, to process data without modifying end devices or servers, an FPGA on the communication path must handle the processing transparently. Also, when moving the processing of a running FPGA to another FPGA, communication consistency must be maintained. We study these technologies across the circuit, network, and application layers. Mastering FPGAs in a network requires considering not only circuit design but also the flow of communication and the requirements of applications.

## Implementing AI Models on FPGAs

We study how to implement deep neural networks, graph neural networks, and time-series forecasting models on FPGAs to improve response speed and power efficiency. Because a circuit can be configured to match the processing, latency and power consumption are lower than when running the same model in software.

Specifically, we are studying a DNN accelerator that incorporates spatiotemporal compression and a low-code edge platform that makes FPGAs usable as functional units.

## Accelerating Anonymization Mechanisms

Data processed at the edge or in the cloud must be handled in a way that protects personal data. Our lab implements anonymization mechanisms on FPGAs, including trajectory anonymization based on $k$-anonymity, protection of continuously updated and published big data based on $m$-invariance, and a movie recommendation service that securely processes information at the edge using $k$-anonymity.

Running anonymization mechanisms on FPGAs lets us securely process data at the edge or in the cloud with more stable processing time and power consumption than CPUs.

![Illustration of trajectory anonymization](../../../../public/images/research/hardware/trajectory-anonymization.png)

![Overview of the movie recommendation service](../../../../public/images/research/hardware/movie-recommendation.png)

## Processing Platform with Multiple FPGAs

Processing that exceeds the capacity of a single FPGA requires a platform that combines multiple FPGAs. Our lab uses the FPGA computing platform M-KUBOS to build a low-latency processing platform for MEC (Multi-access Edge Computing). MEC processes data at the edge close to users, so keeping latency low is essential. The M-KUBOS-based platform is built to meet this requirement.

![M-KUBOS](../../../../public/images/research/hardware/m-kubos.jpg)
