---
title: Smart Agriculture
order: 5
icon: smart-agriculture
summary: With NARO and other partners, we build the ICT infrastructure for zero-emission greenhouse horticulture.
---

Our lab works with NARO (National Agriculture and Food Research Organization) and other partners to build next-generation greenhouse horticulture systems, using real data from sensor networks that we have built in greenhouses with IoT systems. In recent years, we have focused especially on digital twin technology. This research reproduces and predicts the greenhouse environment and crop growth in cyberspace, with the aim of optimizing energy efficiency and improving crop yield and quality.

![Greenhouse with IoT sensors targeted for digital twin modeling](../../../../public/images/research/smart-agriculture/greenhouse.png)

## Greenhouses with Solar Panels and ZEG

Greenhouse heating systems are in transition from combustion-based systems to electric heat pumps. Achieving ZEG (net Zero Energy Greenhouse), which brings the energy balance of greenhouse horticulture close to zero, is therefore urgent. Our lab aims for a system that meets its electricity needs with power generated inside the greenhouse. On a digital twin, we evaluate how solar panels installed on the walls affect crop growth and simulate energy management in coordination with grid power and storage batteries.

At the same time, physical models of greenhouses are complex. We are therefore also studying data-driven methods that forecast electricity demand as a time series using only sensing data, without relying on a physical model.

![System configuration of a next-generation greenhouse aiming for ZEG](../../../../public/images/research/smart-agriculture/zeg-system.png)

## Microclimate Distribution and Crop Growth

Temperature and light inside a greenhouse vary spatially. This variation affects the rate of photosynthesis and leads directly to variation in crop yield and quality. Our lab aims to build a digital twin that reproduces and predicts the microclimate distribution in a greenhouse and can even predict the final distribution of yield and quality. Our work has three main components:

- Building a coupled simulator that accounts for crop structure: Accurate photosynthesis prediction requires considering the shape of the plants (crop structure) in addition to reproducing the microclimate distribution. We generate and adjust the crop structure from known growth rules and the characteristics of the distribution across the whole greenhouse, and evaluate how the microclimate distribution at the level of crop structure affects the growth of fruit clusters. We are building a coupled simulator of the environment and plants.
- Improving accuracy through leaf temperature measurement: Leaf temperature used to be estimated from environmental data through complex calculations. We are studying a method that measures it directly with sensors and reflects it in the crop structure on the digital twin, improving the accuracy and real-time performance of photosynthesis prediction.
- Data-driven prediction of growth distribution: We directly predict the distribution of yield and quality across the whole greenhouse from large amounts of sensing data, without modeling complex crop structures or the greenhouse itself. We are also building new prediction models using AI.
