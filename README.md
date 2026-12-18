<div align="center">

# SkillGEM

### Agentic Skill Discovery through Action–Effect Mining<br>– A Case Study on Real-World Robot Garment Manipulation

From a robot’s attempts to unfold a single T-shirt, SkillGEM discovers **G**eneralizable skills through action–**E**ffect **M**ining.

Jieao Shi<sup>1,3,\*</sup> · Yudi Lin<sup>2,\*</sup> · Chongkai Gao<sup>1,\*</sup> · Yoonchang Sung<sup>2,†</sup> · Lin Shao<sup>1,3,†</sup>

<sup>1</sup>National University of Singapore · <sup>2</sup>Nanyang Technological University · <sup>3</sup>RoboScience

<sup>\*</sup>Equal contribution · <sup>†</sup>Corresponding authors

[![Project Page](https://img.shields.io/badge/Project-Page-4c1d95?style=for-the-badge)](https://whiteeurya.github.io/SkillGEM/)
[![Paper](https://img.shields.io/badge/Paper-PDF-334155?style=for-the-badge)](https://whiteeurya.github.io/SkillGEM/public/papers/SkillGEM.pdf)
[![arXiv:2612.25417](https://img.shields.io/badge/arXiv-2612.25417-b31b1b?style=for-the-badge)](https://arxiv.org/abs/2612.25417)
[![Video](https://img.shields.io/badge/Video-Watch-0f766e?style=for-the-badge)](https://whiteeurya.github.io/SkillGEM/#demo)

<img src="assets/teaser.webp" width="560" alt="A surprising interaction becomes a skill, and the skill transfers to unseen garments">

</div>

## Overview

Vision-language agents reach strong zero-shot performance on semantically grounded manipulation, but struggle with real-world garment unfolding, where self-occlusion and deformable dynamics make the effect of an action hard to predict. **SkillGEM** discovers reusable manipulation skills from an agent's own zero-shot unfolding experience. It finds interactions whose observed outcome differs from the intention the agent recorded before acting, keeps those that resolve configurations where the agent repeatedly gets stuck, and consolidates them into observation-conditioned `SKILL.md` files.

With the skill library acquired on a single source T-shirt and then frozen, SkillGEM reaches **93.3%** unfolding success on seven unseen T-shirts, compared with **52.4%** for the zero-shot base agent.

This repository releases the prompts and the discovered skills. It contains no robot code.

## Results

We evaluate each method on seven unseen T-shirts (G1–G7) of different sizes, colours and fabrics. Each garment has 10 automatic and 5 manual reset episodes, for 105 episodes per method.

| Method | Automatic reset | Manual reset | Overall |
| :-- | :--: | :--: | :--: |
| Zero-shot base agent | 45/70 (64.3%) | 10/35 (28.6%) | 55/105 (52.4%) |
| **SkillGEM** | **68/70 (97.1%)** | **30/35 (85.7%)** | **98/105 (93.3%)** |

## Method

<p align="center">
  <img src="assets/method_overview.webp" width="100%" alt="SkillGEM framework: autonomous exploration, failure library, surprising interactions, verify and filter, skill consolidation">
</p>

1. **Autonomous exploration.** The base agent unfolds the source garment, proposes ranked candidate actions and records the intended effect of each action before executing it.
2. **Failure library.** Configurations where the agent repeatedly gets stuck are collected as discovery targets.
3. **Surprising interactions.** Effects that the recorded intention did not anticipate are mined from the interaction history.
4. **Verify and filter.** An effect is kept only if producing it on purpose would resolve a class in the failure library.
5. **Skill consolidation.** Kept effects are written as skills with the sections *When to use*, *How to act*, *When to stop* and *Evidence*, in terms of garment structures visible in any observation.

The [project website source](https://github.com/WhiteEurya/SkillGEM/tree/gh-pages) is on the `gh-pages` branch.

## Repository Structure

```
prompts/
  discovery.txt     skill discovery from the interaction history, run three times
  merge.txt         merging the three libraries into one
  evaluation.txt    the agent that operates the robot with the skill library
skills/
  <name>/SKILL.md   the discovered skills
assets/             figures
```

The discovery and merge prompts each contain the full prompt, including the file instructions at the end.

## Usage

### 1. Prepare the interaction history

Collect the interactions of the robot on the source garment in one folder, in the layout that the file instructions at the end of [`prompts/discovery.txt`](prompts/discovery.txt) expect:

- `records.jsonl`: one line per interaction, with the executed action and the intention the agent wrote before acting;
- `sheets/*.jpg`: the BEFORE and AFTER photos of every interaction, each labelled with its interaction number `#N`;
- `index.json`: how the data is laid out, and the list of episodes.

### 2. Discover skills

Give a coding agent that can read and write files in this folder the prompt [`prompts/discovery.txt`](prompts/discovery.txt). It compares each recorded intention with the outcome, builds a library of the configurations where the robot gets stuck, keeps the unexpected effects that resolve them, and writes them as skills.

Run discovery three times, each in its own copy of the folder, with prompt and data unchanged. A single run can miss a configuration or an effect; three runs give three libraries.

### 3. Merge the libraries

Put the three skill folders under `libraries/1/skills/`, `libraries/2/skills/` and `libraries/3/skills/` next to the same interaction history, and give the agent [`prompts/merge.txt`](prompts/merge.txt). It aligns skills by configuration, grasp point, direction and effect, checks them against the interaction records, and writes the final library to `skills/`.

Keep the final library fixed during evaluation.

### 4. Evaluate with the skills

[`prompts/evaluation.txt`](prompts/evaluation.txt) is the prompt of the agent that operates the robot during evaluation, with the acquired library. It is not tied to these skills: it works with any library of SKILL.md files. The interaction history of step 1 is collected with the same agent and an empty library, as described in Appendix B.1 of the paper.

1. Concatenate the SKILL.md files in [`skills/`](skills/), one after another.
2. Replace the placeholder `{{SKILL_LIBRARY}}` at the end of `evaluation.txt` with this text.
3. At every step, give the agent the prompt with two images: first the current observation of the garment, then a goal image showing the garment unfolded, in the same view.
4. The agent returns a decision (ACTION, DONE or ABSTAIN), the selected skill (or `None` for a direct action), the observation, the action and its intention. The action is one lift-pull-place: a grasp point and a place point in pixels and a lifting height. Your robot interface executes it with one arm and captures the next observation.

### 5. Inspect the outputs

| Step | Output | Content |
| --- | --- | --- |
| Discovery | `effects.jsonl` | per interaction: the observed changes, which of them were unexpected, and whether the state improved |
| Discovery | `assignments.jsonl` | per interaction: each part not yet in place, its physical relations, and its failure class before and after |
| Discovery | `failures.json` | the failure library: stuck configurations, the records showing them, what was tried and why it did not help |
| Discovery | `candidates.json` | the kept and discarded effects, with their record numbers |
| Discovery, merge | `skills/<number>_<name>/SKILL.md` | one file per skill |
| Merge | `groups.json` | which skills of the three libraries were merged into one |
| Evaluation | the agent's answer | decision, skill, observation, action (grasp point, place point, lifting height) and intention |

DONE is the planner's completion decision. Check the saved observations when assessing physical success.

## Discovered Skills

The final library in [`skills/`](skills/):

| Skill | Use when | Action |
| --- | --- | --- |
| [`slide_top_layer_off_fold`](skills/slide_top_layer_off_fold/SKILL.md) | a sleeve or side is folded completely under the body | grasp the opposite side of the garment and pull the body away from the hidden part |
| [`move_back_to_center`](skills/move_back_to_center/SKILL.md) | a part that must extend outward lies at the table border | grasp the garment on the far side and pull it away from the border |
| [`reflect_flap_across_fold`](skills/reflect_flap_across_fold/SKILL.md) | a sleeve, shoulder flap or hem corner lies on top of the body | grasp its free end and carry it across its fold edge to the mirror position |
| [`extend_crumpled_sleeve`](skills/extend_crumpled_sleeve/SKILL.md) | a sleeve beside the body is bunched or shortened | grasp the cuff and pull outward along the sleeve axis, only to full length |

Each SKILL.md has the sections *When to use*, *How to act*, *When to stop* and *Evidence*. Numbers in *Evidence* are interaction numbers in the history.

## Citation

[arXiv:2612.25417](https://arxiv.org/abs/2612.25417) · [DOI 10.48550/arXiv.2612.25417](https://doi.org/10.48550/arXiv.2612.25417) · [Download BibTeX](https://whiteeurya.github.io/SkillGEM/public/papers/SkillGEM.bib)

```bibtex
@misc{shi2026skillgem,
  title         = {{SkillGEM}: Agentic Skill Discovery through Action--Effect Mining -- A Case Study on Real-World Robot Garment Manipulation},
  author        = {Shi, Jieao and Lin, Yudi and Gao, Chongkai and Sung, Yoonchang and Shao, Lin},
  year          = {2026},
  eprint        = {2612.25417},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO},
  doi           = {10.48550/arXiv.2612.25417},
  url           = {https://arxiv.org/abs/2612.25417}
}
```

## License

Copyright © 2026 SkillGEM Authors.

The prompts, skills, and figures in this repository are licensed under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). See [LICENSE](LICENSE) for the full terms.
