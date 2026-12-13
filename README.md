# RoboGEM: Generalizable Skill Discovery for Robotic Cloth Manipulation Agents through Action–Effect Mining

Companion materials for *Generalizable Skill Discovery for Robotic Cloth Manipulation Agents through Action–Effect Mining*.

[Project website](https://whiteeurya.github.io/GEM/)

## Contents

- `prompts/discovery.txt`: full RoboGEM skill-discovery prompt, including intention–outcome comparison, recurring-failure analysis, filtering, consolidation and abstraction.
- `prompts/evaluation.txt`: base-agent / deployment prompt. Use the same prompt with an empty skill directory for the zero-shot baseline, or the frozen four-skill library for RoboGEM.
- `prompts/discovery-without-*.txt`: two ablation prompts.
- `skills/*/SKILL.md`: four skill specifications from the paper appendix.

## Agent configuration

Both the base agent (exploration and deployment) and the offline coding agent (skill discovery, including the ablation variants) use GPT-6 Astra with high reasoning effort. Their roles differ through their prompts and available inputs.

## Discover skills from interaction records

Give a coding agent the discovery prompt and your own episode-ordered records: before/after images, executed grasp and pull, and the intention recorded **before** execution. Keep episode boundaries and record identifiers. The prompt asks the agent to compare intended and observed effects, collect recurring difficulties, retain relevant unexpected effects, and write reusable SKILL.md files with supporting evidence. Use only source-garment records for acquisition.

## Evaluate a frozen library

At each step provide `observation.png`, `goal.png`, and the `skills/` directory with `prompts/evaluation.txt`. The agent returns structured JSON with ranked actions and pre-execution intentions. Your robot adapter must ground pixel coordinates and validate and execute a lift–pull–place action, then capture a fresh observation. Freeze the library before evaluating unseen garments.

The paper uses 10 automatic and 5 manual resets per unseen garment, seven unseen garments (105 episodes), and action budgets of 12 for small and 20 for medium/large garments. Success requires both sleeves extended and the body broadly spread without substantial folds or severe self-occlusion; minor wrinkles are allowed.

## Scope and provenance

This is a **prompt and skill specification release**, transcribed from the manuscript appendix. It is not the complete robot runtime or a one-command reproduction of the reported experiments. Hardware calibration, robot adapters, model access, recordings and evaluation episode manifests are not included. No video dataset is bundled in this release. Skills are language specifications interpreted by the base agent, not executable robot-control Python.
