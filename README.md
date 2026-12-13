# RoboGEM

Generalizable Skill Discovery for Robotic Cloth Manipulation Agents through Action–Effect Mining

[Project website](https://whiteeurya.github.io/GEM/) · [Paper (PDF)](https://whiteeurya.github.io/GEM/public/papers/RoboGEM.pdf)

This guide covers the prompts and skills of RoboGEM: discovering skills from recorded garment-unfolding interactions, merging the results into one library, and using the library when the robot plans an action. The repository contains prompts and skill files only, no robot code.

Each action uses one gripper: it grasps visible fabric, lifts it, pulls it, places it and releases it.

## 1. Prepare the interaction history

Collect the interactions of the robot on the source garment in one folder, in the layout that the file instructions at the end of [`prompts/discovery.txt`](prompts/discovery.txt) expect:

- `records.jsonl`: one line per interaction, with the executed action and the intention the agent wrote before acting;
- `sheets/*.jpg`: the BEFORE and AFTER photos of every interaction, each labelled with its interaction number `#N`;
- `index.json`: how the data is laid out, and the list of episodes.

## 2. Discover skills

Give a coding agent that can read and write files in this folder the prompt [`prompts/discovery.txt`](prompts/discovery.txt). It compares each recorded intention with the outcome, builds a library of the configurations where the robot gets stuck, keeps the unexpected effects that resolve them, and writes them as skills.

Run discovery three times, each in its own copy of the folder, with prompt and data unchanged. A single run can miss a configuration or an effect; three runs give three libraries.

The prompts name no target skill, garment part or pull direction. The only domain fact they give is that the gripper reliably holds only the topmost layer at the grasp point.

## 3. Merge the libraries

Put the three skill folders under `libraries/1/skills/`, `libraries/2/skills/` and `libraries/3/skills/` next to the same interaction history, and give the agent [`prompts/merge.txt`](prompts/merge.txt). It aligns skills by configuration, grasp point, direction and effect, checks them against the interaction records, and writes the final library to `skills/`.

Keep the final library fixed during evaluation.

## 4. Evaluate with the skills

[`prompts/evaluation.txt`](prompts/evaluation.txt) is the prompt of the agent that operates the robot during evaluation, with the acquired library. It is not tied to these skills: it works with any library of SKILL.md files. The interaction history of step 1 is collected with the same agent and an empty library, as described in Appendix B.1 of the paper.

1. Concatenate the SKILL.md files in [`skills/`](skills/), one after another.
2. Replace the placeholder `{{SKILL_LIBRARY}}` at the end of `evaluation.txt` with this text.
3. At every step, give the agent the prompt with two images: first the current observation of the garment, then a goal image showing the garment unfolded, in the same view.
4. The agent returns a decision (ACTION, DONE or ABSTAIN), the selected skill (or `None` for a direct action), the observation, the action and its intention. The action is one lift-pull-place: a grasp point and a place point in pixels and a lifting height. Your robot interface executes it with one arm and captures the next observation.

## 5. Inspect the outputs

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

## Skills

The final library in [`skills/`](skills/):

| Skill | Use when | Action |
| --- | --- | --- |
| [`slide_top_layer_off_fold`](skills/slide_top_layer_off_fold/SKILL.md) | a sleeve or side is folded completely under the body | grasp the opposite side of the garment and pull the body away from the hidden part |
| [`move_back_to_center`](skills/move_back_to_center/SKILL.md) | a part that must extend outward lies at the table border | grasp the garment on the far side and pull it away from the border |
| [`reflect_flap_across_fold`](skills/reflect_flap_across_fold/SKILL.md) | a sleeve, shoulder flap or hem corner lies on top of the body | grasp its free end and carry it across its fold edge to the mirror position |
| [`extend_crumpled_sleeve`](skills/extend_crumpled_sleeve/SKILL.md) | a sleeve beside the body is bunched or shortened | grasp the cuff and pull outward along the sleeve axis, only to full length |

Each SKILL.md has the sections *When to use*, *How to act*, *When to stop* and *Evidence*. Numbers in *Evidence* are interaction numbers in the history.

## File overview

| Component | File |
| --- | --- |
| Skill discovery, run three times | [`prompts/discovery.txt`](prompts/discovery.txt) |
| Merging the three libraries | [`prompts/merge.txt`](prompts/merge.txt) |
| Evaluation with the skill library | [`prompts/evaluation.txt`](prompts/evaluation.txt) |
| Final skill library | [`skills/<name>/SKILL.md`](skills/) |

The discovery and merge prompts each contain the full prompt, including the file instructions at the end.

## Citation

```bibtex
@article{shi2026robogem,
  title  = {RoboGEM: Generalizable Skill Discovery for Robotic Cloth Manipulation Agents through Action--Effect Mining},
  author = {Shi, Jieao and Lin, Yudi and Gao, Chongkai and Sung, Yoonchang and Shao, Lin},
  year   = {2026}
}
```
