# Machine Learning Hardware and Deployment

[Checklist](#core-checklist) · [Try it](#independent-practice)

## Start here

Training learns a model; inference uses it. The amount of data, response-time requirement, available power and deployment location determine which hardware is suitable. A large training system and a small device using the resulting model may need very different resources.

## Syllabus mapping

A4.1.2 — SL core. Connect hardware choices to [learning approaches](./ml-fundamentals), [CPU/GPU roles](../a1-computer-fundamentals/computer-hardware) and [cloud services](../a1-computer-fundamentals/cloud-computing).

## Core checklist

- Distinguish processing, memory, storage and network needs.
- Explain why parallel hardware can help suitable ML workloads.
- Choose between local, edge, cloud and larger shared systems.
- Discuss power, cost, privacy and scalability alongside speed.

## Hardware choices

| Hardware or platform | Role | Suitable situation | Trade-off |
|---|---|---|---|
| Standard laptop / CPU | General-purpose processing, development and small models | A small tabular dataset or prototype | Limited memory and processing capacity for a large model |
| GPU | Many parallel operations, especially matrix and tensor calculations | Training an image model | Hardware cost, memory limits, power and cooling |
| ASIC | Chip designed for a particular kind of workload | Repeated specialized inference at scale | Efficient for its target work but less flexible |
| TPU | An example of an ASIC designed for tensor/ML workloads | Supported neural-network workloads | Suitability depends on software support and workload |
| FPGA | Reconfigurable hardware logic | A specialized pipeline needing low latency | More complex development and configuration |
| Edge device | Processing close to the sensor or user | A camera making immediate local predictions | Limited energy, memory, cooling and update capacity |
| Cloud platform | Rent processing, storage and managed services | Temporary demand or scaling beyond local hardware | Network dependence, ongoing cost and data-governance needs |
| HPC centre | Many coordinated computing resources | Large training jobs or research workloads | Expensive infrastructure and coordination overhead |

These are not mutually exclusive alternatives: a cloud platform may provide GPUs or TPUs, and an edge device may contain an ASIC. More expensive hardware is not automatically better for a small task.

## Reasoning from requirements

1. Estimate data and model size: enough storage and working memory are needed.
2. Decide whether the workload is training, inference or both.
3. Identify parallel work, response time and expected request volume.
4. Check energy, cooling, cost, network access and privacy constraints.
5. Justify the choice and state a limitation that still needs managing.

## Worked scenario: wildlife camera

A remote camera has limited battery power and an unreliable connection. A compact model on an edge device can identify likely animal sightings locally and send only selected images. This reduces transfers and enables responses without a live connection. Its limited memory may rule out a large model; collecting and training a better model elsewhere can still be useful. It needs a safe way to update the model and check errors.

## Independent practice

### A4.1.2 — Reading labels on a moving conveyor {#practice-a4-1-2}

A team prototypes on a few hundred images, trains a larger model once a month and must make immediate sorting decisions without an internet connection. Recommend hardware for each stage. Explain when a specialized chip could help.

<details><summary>Check your answer</summary>

A laptop may handle the prototype if the data and model fit in memory. For larger training runs, rent cloud GPUs or TPUs for parallel work and allow for image storage and upload costs. Use an edge device beside the conveyor for offline inference. A dedicated ASIC can reduce energy per prediction at high volume, while an FPGA can be reconfigured if the processing pipeline changes. Test latency and accuracy on actual labels before investing.

</details>

### More practice

1. A school trains a small attendance model from a few hundred records. Explain why a laptop may be more suitable than renting an HPC system.
2. A service must train a large image model occasionally. Justify rented GPU resources and identify two costs beyond the advertised processing price.
3. Explain why a cloud platform and a GPU are not competing categories at the same level.

<details><summary>Answers</summary>

1. The small job may fit local processing and memory, while avoiding rental and setup costs. Measure whether it meets the required time and accuracy.
2. Parallel processing may shorten suitable training work without buying hardware. Storage, transfers, configuration time or service charges can add cost; data privacy and availability also need checking.
3. A platform delivers resources and services; a GPU is a processor type that the platform can supply.

</details>

## Quick self-test

For each recommendation, name the workload, constraint, resource and consequence. “GPUs are faster” alone does not explain suitability.
