# RoboGEM: Generalizable Skill Discovery for Robotic Cloth Manipulation Agents through Action–Effect Mining

Skill-discovery prompts, discovered skills and the evaluation prompt for RoboGEM. [Project website](https://whiteeurya.github.io/GEM/) · [Paper (PDF)](https://whiteeurya.github.io/GEM/public/papers/RoboGEM.pdf)

## How the skills were produced

The skills were not generated in a single pass. The same discovery prompt was run three times independently on the same interaction history, and a merge prompt combined the three results into one library.

1. **Discovery.** The input is the interaction history of a robot unfolding the source T-shirt. Each interaction has a BEFORE and an AFTER photo, the executed action, and the intention the agent wrote before acting. The coding agent reads all photos, follows the five steps of [`prompts/discovery.txt`](prompts/discovery.txt), and writes a skill library.
2. **Three independent runs.** With prompt and data unchanged, discovery is run three times, giving three libraries.
3. **Merge.** [`prompts/merge.txt`](prompts/merge.txt) gives the three libraries to the coding agent. It aligns skills by configuration, grasp point, direction and effect, checks them against the interaction records, and writes the final library.

The prompts name no target skill, garment part or pull direction. The only domain fact they give is that the gripper reliably holds only the topmost layer at the grasp point.

## Repository layout

```
prompts/
  discovery.txt     discovery prompt, run three times
  merge.txt         merge prompt, combines the three libraries
  evaluation.txt    prompt of the planning agent on the real robot; takes the skill library
skills/
  <name>/SKILL.md   the four skills
```

The discovery and merge prompts each contain the full prompt, including the file instructions at the end.

## Skills

| Skill | Use when | Action |
| --- | --- | --- |
| [`slide_top_layer_off_fold`](skills/slide_top_layer_off_fold/SKILL.md) | a sleeve or side is folded completely under the body | grasp the opposite side of the garment and pull the body away from the hidden part |
| [`move_back_to_center`](skills/move_back_to_center/SKILL.md) | a part that must extend outward lies at the table border | grasp the garment on the far side and pull it away from the border |
| [`reflect_flap_across_fold`](skills/reflect_flap_across_fold/SKILL.md) | a sleeve, shoulder flap or hem corner lies on top of the body | grasp its free end and carry it across its fold edge to the mirror position |
| [`extend_crumpled_sleeve`](skills/extend_crumpled_sleeve/SKILL.md) | a sleeve beside the body is bunched or shortened | grasp the cuff and pull outward along the sleeve axis, only to full length |

Each SKILL.md has the sections *When to use*, *How to act*, *When to stop* and *Evidence*. Numbers in *Evidence* are interaction indices in the history.

## Discover skills from your own interactions

The discovery and merge prompts are run by a coding agent that can read and write files in its working folder.

1. **Prepare the interaction history** in one folder, in the layout the file instructions of [`prompts/discovery.txt`](prompts/discovery.txt) expect:
   - `records.jsonl`: one line per interaction, with the executed action and the intention the agent wrote before acting;
   - `sheets/*.jpg`: the BEFORE and AFTER photos of every interaction, each labelled with its interaction number `#N`;
   - `index.json`: how the data is laid out, and the list of episodes.
2. **Discover.** Give the agent `discovery.txt` in that folder. It writes `effects.jsonl`, `failures.json`, `candidates.json` and one `skills/<number>_<name>/SKILL.md` per skill. Repeat this three times in separate copies of the folder.
3. **Merge.** Put the three skill folders under `libraries/1/skills/`, `libraries/2/skills/` and `libraries/3/skills/` next to the same history, and give the agent [`prompts/merge.txt`](prompts/merge.txt). It writes the final library to `skills/`.
4. Use the final library with the evaluation prompt as described below.

## Use the skills on the robot

[`prompts/evaluation.txt`](prompts/evaluation.txt) is the prompt of the planning agent that operates the robot during evaluation. It is not tied to these skills: it works with any library of SKILL.md files.

1. Build the skill library text: concatenate the SKILL.md files in [`skills/`](skills/), one after another.
2. Replace the placeholder `{{SKILL_LIBRARY}}` at the end of `evaluation.txt` with this text.
3. At every step, give the agent this prompt with two images: first the current observation of the garment, then the goal image.
4. The agent answers with a decision (ACTION, DONE or ABSTAIN), the chosen skill, and an action described by grasp location, motion and release location on visible garment structures. Your robot interface turns this action into a grasp-and-pull and captures the next observation.

## Citation

```bibtex
@article{shi2026robogem,
  title  = {RoboGEM: Generalizable Skill Discovery for Robotic Cloth Manipulation Agents through Action--Effect Mining},
  author = {Shi, Jieao and Lin, Yudi and Gao, Chongkai and Sung, Yoonchang and Shao, Lin},
  year   = {2026}
}
```
