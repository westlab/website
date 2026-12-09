---
title: Smart Community and Smart City Information Infrastructure
order: 6
icon: smart-community
summary: We build information infrastructure that activates information flow and supports daily life in local communities.
---

Our lab studies how to use data collected through sensors and networks for services for residents, and how to keep such systems running within the community. Our scope runs from information banks that hold data, to the services that use it, to the institutional challenges of sustaining operations. We conduct demonstrations in the Urawa-Misono district of Saitama City, in cooperation with the local government and companies.

## Demonstration in the Urawa-Misono District

The Urawa-Misono district is a land readjustment project area of about 320 ha, with a planned population of about 32,000 and about 16,000 residents as of March 2023. Professor Nishi serves as chair of the Urban Design Center Misono (UDCMi), the district's community development hub. In cooperation with Saitama City and companies, we have handled everything from installing sensors and wireless networks in the city blocks to operating services for residents. UDCMi's initiatives are operated continuously as local services together with local residents.

![Implementation structure of the Misono Data Mirai Project](../../../../public/images/research/smart-community/misono-data-mirai-project.png)

## Regional Information Bank

A regional information bank is a mechanism that holds personal data with residents' consent, uses it for services, and returns the benefits to the community. VCRM (Vendor and Consumer Relationship Management), which our lab proposed, manages on a per-contract basis which businesses may use which data and under what conditions, and residents can review and change these terms at any time. VCRM is in actual operation in Saitama City.

We have also implemented a function that detects data flows, as well as functions that combine anonymization and secure computation to aggregate data and perform accounting while keeping the data confidential.

## Services That Use the Data

- Walking Mile Health Service: Local currency points are awarded according to walking miles measured by activity trackers and miles earned by touching a WAON card to a touch stand in the city blocks. Combined with purchase history and body composition data, we distributed health reports and offered discounts on gym use.
- Eco-Nudge: From the electricity usage data of smart houses, we automatically create reports that prompt residents to review air-conditioning temperature settings and usage hours. The homes are also equipped with sensors for temperature, humidity, CO₂ concentration, and more.
- Housing Performance Diagnosis: We have a technique that estimates a home's thermal transmittance from air-conditioning power consumption and room temperature data alone, with an error of about 10% relative to the design value. At UDCMi, a Green New Deal scheme that introduces energy-saving renovations with no upfront cost is under consideration, and we expect this technique to lower the cost of selecting eligible homes.
- Location Services: We installed 160 BLE antennas in the city blocks and obtained the location of bicycles and of children commuting to school. Using this data in anonymized form can help design bicycle parking and pedestrian routes and identify dangerous intersections.

![Environment for acquiring health data](../../../../public/images/research/smart-community/health-data-devices.png)

![Example of sensor installation in a smart house](../../../../public/images/research/smart-community/smart-house-sensors.png)

![BLE infrastructure in the city blocks](../../../../public/images/research/smart-community/ble-infrastructure.png)

## Commercialization and Future Challenges

The information bank is operated commercially by local companies and SoftBank. Our joint research partner FeliCa Pocket Marketing (the first company certified as an information bank by the Japan IT Federation) plans to expand it through the regional communication app "Yomusubi." Given the company's scale, it expects to reach about 15 municipalities and 500,000 users in five years (as of 2023). A survey of residents and businesses showed that businesses are more cautious than residents about the handling of personal data. A platform for anonymized data benefits both the side that provides data and the side that uses it.

Meanwhile, as information and communications become central to the economy, the gap between the economy and administrative frameworks is widening. For example, with online shopping deliveries, residents' information flows outside the community, and as EVs become widespread, it becomes difficult to levy taxes that fund roads. These are future issues under discussion with Saitama City. The mechanisms for detecting data flows and secure computation that our lab builds provide a technical foundation for applying the beneficiary-pays principle to information infrastructure as well.
