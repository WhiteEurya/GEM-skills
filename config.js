// Project page configuration.
window.GEM_CONFIG = {
  "presentation": {
    "animations": true
  },
  "identity": {
    "gemAsset": "public/favicon.svg",
    "skillTones": [
      "jade",
      "amber",
      "rose",
      "blue"
    ]
  },
  "evaluation": {
    "automaticTrials": 10,
    "manualTrials": 5
  },
  "skillAtlas": {
    "title": "Skills discovered by SkillGEM",
    "autoplay": true,
    "animationDuration": 6000,
    "items": [
      {
        "id": "slide_top_layer_off_fold",
        "label": "Opposite-side unfolding",
        "title": "Opposite-side unfolding",
        "geometry": "opposite-side",
        "color": "#007e87",
        "example": "G2 · Opposite-side pull",
        "when": "A fold hides cloth underneath or between layers, and no free flap edge can be grasped. This includes outer folds, body-crossing creases, and narrow twisted tubes.",
        "how": "Grasp a single layer on the opposite side, well away from the fold. Pull away along the fold-edge normal by about 2w.",
        "effect": "The concealed region emerges: a missing sleeve or half-body reappears, a body crease opens, or a narrow tube widens.",
        "stop": "Stop when the straight stretch of the outline or the crease is gone and the hidden part is visible. If the observation shows a flap with a visible free edge on top, use folded-flap unfolding instead.",
        "rule": "Opposite side · along the normal · about 2w",
        "alt": "Schematic of an outer fold: chord AB and midpoint M define normal n into the visible layer. Grasp G lies near opposite outline point Q. G travels 2w while the fold rolls about w, revealing the lower layer.",
        "construction": "Join fold-edge endpoints A and B as chord L, with midpoint M. Point normal n into the garment for an outer fold, toward the bounded region for a crease, or toward the root for a tube. Estimate hidden width w from the mirrored outline, half the missing length, or root width minus tube width. Cast ray Mn to opposite outline Q; place G at roughly two thirds to four fifths of MQ, farther than 1.2w from L and at least a quarter chord length from each endpoint. Drag about 2w along n, keeping the drag line through M and at least 70° to L. Limit a single drag to about a third of the garment width.",
        "avoid": "Grasping fold endpoints or both layers can translate the garment; pulling parallel to the fold can rotate it. Keep the grasp on one layer, away from the fold edge. A visible free flap calls for folded-flap unfolding.",
        "evidence": "Pulling the body on the opposite side brought out half-bodies and sleeves folded underneath at the far side, an effect not anticipated in the recorded intentions. In the same states, grasping fold end points and pulling along the fold stayed ineffective. Pulling one side perpendicular to a crease opened it.",
        "limitations": "The clip illustrates the opposite-side pull on one garment; the schematic shows the construction.",
        "source": "Real-robot demonstration on G2.",
        "video": "public/videos/revised-skills/slide_top_layer_off_fold.mp4",
        "poster": "public/images/revised-skills/slide_top_layer_off_fold.jpg",
        "gif": "public/videos/revised-skills/slide_top_layer_off_fold.gif",
        "after": "public/images/revised-skills/slide_top_layer_off_fold-after.jpg"
      },
      {
        "id": "move_back_to_center",
        "label": "Make space",
        "title": "Make space",
        "geometry": "recenter",
        "color": "#9a6309",
        "example": "G5 · Reposition",
        "when": "The garment reaches the table or image boundary, and the sleeve or hem that still needs unfolding lies on that side.",
        "how": "Grasp a broad shoulder or hem edge away from the boundary. Move the whole garment toward the table centre, then resume unfolding.",
        "effect": "The garment lies inside the workspace with at least one sleeve length of free space on every side.",
        "stop": "Stop repositioning when the garment is entirely inside the image with free space to every edge. Then perform the unfolding action that was originally intended.",
        "rule": "Move the whole garment · then unfold",
        "alt": "Schematic: a garment crosses the right table edge. A grasp on the opposite shoulder translates the entire garment left toward the table centre without changing its shape, leaving room for unfolding.",
        "construction": "Pause unfolding. Grasp along a broad shoulder line or hem on the side away from the table edge. Drag the whole garment straight toward the centre until there is at least one sleeve length of space on every side; then resume the intended unfolding action.",
        "avoid": "Do not continue pulling toward the table edge: the cloth piles up where there is no room to unfold. Avoid a grasp that folds the opposite half over instead of translating the garment.",
        "evidence": "Unfolding pulls on a part lying at the table edge piled the cloth up instead of spreading it, and garments that drifted to the edge during repeated pulls on one side stopped improving.",
        "limitations": "The clip illustrates the operation on one garment; the schematic shows the construction.",
        "source": "Real-robot demonstration on G5.",
        "video": "public/videos/revised-skills/move_back_to_center-short.mp4",
        "poster": "public/images/revised-skills/move_back_to_center-short.jpg",
        "after": "public/images/revised-skills/move_back_to_center-short-after.jpg"
      },
      {
        "id": "reflect_flap_across_fold",
        "label": "Folded-flap unfolding",
        "title": "Folded-flap unfolding",
        "geometry": "reflection",
        "color": "#4267b0",
        "example": "G2 · Folded-flap opening",
        "when": "A sleeve, shoulder flap, hem corner, or half-body lies on top of the garment, with an internal fold and a visible free edge.",
        "how": "Grasp the flap’s free edge farthest from the fold. Pull perpendicular across the fold by about 2d, toward its mirror position.",
        "effect": "The stacked region disappears, the missing protrusion extends beyond the fold, and the fold crease is removed.",
        "stop": "If a flap still lies partly across L, grasp the free-edge point farthest from L and reflect it. Stop when no flap with stacked layers remains.",
        "rule": "Across the fold · approximately 2d",
        "alt": "Schematic: fold line L, free-edge grasp G, and a perpendicular pull toward mirror point G′ across L, approximately 2d away. The upper flap turns over while the body remains in place.",
        "construction": "Use the straight chord through the fold endpoints as L. Find the free-edge point farthest from L; its perpendicular distance is d. For a sharp spike, use the middle of the free edge. Inset G by about 0.1d and stay at least d/3 away from L. Pull perpendicular across L by about 2d, never less than d. For L longer than 2d, reflect the free-edge points near its two ends in two pulls.",
        "avoid": "Do not grasp the crease, drag parallel to it, or pull a single interior layer toward the body. A hidden flap with no free edge needs opposite-side unfolding.",
        "evidence": "Dragging the free end of a sleeve that lies on the chest outward across the shoulder hinge flips the sleeve out in a single step; shoulder flaps and flipped top layers reopen in the same way. Grasping on the hinge, on an unrelated part, or inside a single layer leaves the flap in place or creates a new over-fold.",
        "limitations": "The clip illustrates a local flap opening on one garment; the schematic shows the construction.",
        "source": "Real-robot demonstration on G2.",
        "video": "public/videos/revised-skills/reflect_flap_across_fold-short.mp4",
        "poster": "public/images/revised-skills/reflect_flap_across_fold-short.jpg",
        "after": "public/images/revised-skills/reflect_flap_across_fold-short-after.jpg"
      },
      {
        "id": "extend_crumpled_sleeve",
        "label": "Sleeve extension",
        "title": "Sleeve extension",
        "geometry": "sleeve",
        "color": "#487d60",
        "example": "G5 · Sleeve extension",
        "when": "The body is basically flat and the other sleeve points outward, but one sleeve is gathered or twisted beside the shoulder with its cuff visible.",
        "how": "Grasp the cuff, not the sleeve root. Pull outward along the shoulder-line continuation by at most one sleeve length.",
        "effect": "The cuff lies outside the body outline and points away from the collar. Slight wrinkles or a pointed sleeve are acceptable.",
        "stop": "Stop as soon as the cuff lies outside the body outline. If the garment lies near the table edge, make space first.",
        "rule": "From the cuff · outward along the shoulder",
        "alt": "Schematic: the body and opposite sleeve stay spread while grasp G at the visible cuff moves outward along the shoulder-line continuation. The gathered sleeve extends beyond the body side.",
        "construction": "Choose the visible cuff edge farthest from the collar, rather than the sleeve root. Drag outward along the continuation of the shoulder line, away from the collar, by no more than one sleeve length, ending outside the side of the body.",
        "avoid": "The drag must have no component toward the body centre line or chest; pulling across the collar creates a new flap. If the cuff is hidden under the body, use opposite-side unfolding.",
        "evidence": "Grasping the cuff and dragging along the shoulder line brought crumpled sleeves out in one step. Repeated pulls on the sleeve root left a twisted sleeve unchanged while the garment drifted toward the table edge, and pulls toward the chest or collar folded the sleeve over the body.",
        "limitations": "The clip illustrates the operation on one garment; the schematic shows the construction.",
        "source": "Real-robot demonstration on G5.",
        "video": "public/videos/revised-skills/extend_crumpled_sleeve-short.mp4",
        "poster": "public/images/revised-skills/extend_crumpled_sleeve-short.jpg",
        "after": "public/images/revised-skills/extend_crumpled_sleeve-short-after.jpg"
      }
    ]
  },
  "paper": {
    "acronym": "SkillGEM",
    "title": "Agent Skill Discovery through Action–Effect Mining – A Case Study on Real-World Robot Garment Manipulation",
    "authors": [
      {
        "name": "Jieao Shi",
        "affiliation": "1,*",
        "url": null
      },
      {
        "name": "Yudi Lin",
        "affiliation": "2,*",
        "url": null
      },
      {
        "name": "Chongkai Gao",
        "affiliation": "1,*",
        "url": null
      },
      {
        "name": "Yoonchang Sung",
        "affiliation": "2,†",
        "url": null
      },
      {
        "name": "Lin Shao",
        "affiliation": "1,†",
        "url": null
      }
    ],
    "affiliations": [
      "¹ National University of Singapore",
      "² Nanyang Technological University"
    ],
    "authorsPending": false,
    "links": {
      "paper": "public/papers/SkillGEM.pdf?v=e64da40da3e8",
      "arxiv": null,
      "code": "https://github.com/WhiteEurya/SkillGEM",
      "supplementary": null
    },
    "abstract": "Recent advances in vision-language agents have enabled strong zero-shot performance on semantically grounded robot manipulation tasks, such as long-horizon pick-and-place tasks. However, their effectiveness remains limited in more complex tasks like real-world garment unfolding, where severe self-occlusion and complex deformable dynamics lead to inefficient exploration and low success rates. To address these challenges, we present SkillGEM, a framework for Generalizable Skill Discovery through Action–Effect Mining (GEM). It discovers and consolidates reusable manipulation skills from an agent’s own zero-shot garment unfolding experience. Our key insight is to identify transitions with discrepancies between the agent’s stated intentions and observed outcomes, then consolidate them into reusable observation-conditioned manipulation skills after assessing their capability to solve previously encountered challenging observations. Real-world garment unfolding experiments demonstrate that SkillGEM largely improves task success rates and expands the range of challenging configurations the agent can resolve. With the skill library frozen after acquisition on a single source T-shirt, SkillGEM achieves a 93.3% unfolding success rate on seven unseen T-shirts, compared with 52.4% for the zero-shot base agent.",
    "bibtex": "@misc{shi2026skillgem,\n  title  = {{SkillGEM}: Agent Skill Discovery through Action--Effect Mining -- A Case Study on Real-World Robot Garment Manipulation},\n  author = {Shi, Jieao and Lin, Yudi and Gao, Chongkai and Sung, Yoonchang and Shao, Lin},\n  year   = {2026},\n  url    = {https://whiteeurya.github.io/SkillGEM/}\n}"
  },
  "media": {
    "hero": {
      "video": "public/videos/demo.mp4?v=afb9863cf452",
      "poster": "public/images/demo-poster.jpg?v=81251c0913b6",
      "autoplay": true
    },
    "method": "public/images/method-overview.webp",
    "teaser": "public/images/teaser.webp",
    "garments": [
      {
        "id": "G1",
        "label": "Gray T-shirt",
        "size": "Large",
        "video": "public/videos/G1_720p.mp4",
        "poster": "public/images/G1-4K-poster.jpg",
        "image": "public/images/g1-garment.webp",
        "role": "Unseen garment",
        "results": {
          "base": {
            "auto": 6,
            "manual": 1
          },
          "gem": {
            "auto": 10,
            "manual": 4
          }
        },
        "missingMessage": null
      },
      {
        "id": "G2",
        "label": "White graphic T-shirt",
        "size": "Large",
        "video": "public/videos/G2_720p.mp4",
        "poster": "public/images/G2-4K-poster.jpg",
        "image": "public/images/g2-garment.webp",
        "role": "Unseen garment",
        "results": {
          "base": {
            "auto": 5,
            "manual": 0
          },
          "gem": {
            "auto": 9,
            "manual": 4
          }
        },
        "missingMessage": null
      },
      {
        "id": "G3",
        "label": "White cat T-shirt",
        "size": "Medium",
        "video": "public/videos/G3_720p.mp4",
        "poster": "public/images/G3-4K-poster.jpg",
        "image": "public/images/g3-garment.webp",
        "role": "Unseen garment",
        "results": {
          "base": {
            "auto": 8,
            "manual": 1
          },
          "gem": {
            "auto": 10,
            "manual": 5
          }
        },
        "missingMessage": null
      },
      {
        "id": "G4",
        "label": "Pink graphic T-shirt",
        "size": "Large",
        "video": "public/videos/G4_720p.mp4",
        "poster": "public/images/G4-4K-poster.jpg",
        "image": "public/images/g4-garment.webp",
        "role": "Unseen garment",
        "results": {
          "base": {
            "auto": 4,
            "manual": 0
          },
          "gem": {
            "auto": 9,
            "manual": 3
          }
        },
        "missingMessage": null
      },
      {
        "id": "G5",
        "label": "Black T-shirt",
        "size": "Large",
        "video": "public/videos/G5_720p.mp4",
        "poster": "public/images/G5-4K-poster.jpg",
        "image": "public/images/g5-garment.webp",
        "role": "Unseen garment",
        "results": {
          "base": {
            "auto": 5,
            "manual": 1
          },
          "gem": {
            "auto": 10,
            "manual": 4
          }
        },
        "missingMessage": null
      },
      {
        "id": "G6",
        "label": "Black graphic T-shirt",
        "size": "Small",
        "image": "public/images/g6-garment.webp",
        "role": "Unseen garment",
        "results": {
          "base": {
            "auto": 8,
            "manual": 3
          },
          "gem": {
            "auto": 10,
            "manual": 5
          }
        },
        "missingMessage": null,
        "video": "public/videos/G6_720p.mp4",
        "poster": "public/images/G6-4K-poster.jpg"
      },
      {
        "id": "G7",
        "label": "Blue cat T-shirt",
        "size": "Small",
        "image": "public/images/g7-garment.webp",
        "role": "Unseen garment",
        "results": {
          "base": {
            "auto": 9,
            "manual": 4
          },
          "gem": {
            "auto": 10,
            "manual": 5
          }
        },
        "missingMessage": null,
        "video": "public/videos/G7_720p.mp4",
        "poster": "public/images/G7-4K-poster.jpg"
      }
    ],
    "results": "public/images/results-bars.svg?v=493452421611",
    "methodAnimated": "public/images/method-animated.svg",
    "exploration": "public/images/method-exploration.webp",
    "effectMining": "public/images/method-effect-mining.webp"
  },
  "copy": {
    "heroChartTitle": "Unseen-garment success",
    "heroChartScope": "on seven unseen T-shirts",
    "heroCaption": "SkillGEM project demonstration",
    "heroDetail": "2 min 22 sec",
    "insight": "SkillGEM turns unexpected action effects into reusable manipulation skills, acquired on one T-shirt and transferred to seven unseen garments.",
    "methodTitle": "From unexpected effects to reusable skills",
    "methodIntro": "SkillGEM compares the agent’s stated intention with what physically changed. It retains effects that could resolve recurring failures, then consolidates them into observation-conditioned skills.",
    "methodCaption": "SkillGEM framework (Figure 3). Exploration and skill acquisition use a single source T-shirt. The skill library is frozen before deployment on unseen garments.",
    "experimentsTitle": "Real-world experiments",
    "experimentsIntro": "Skills acquired on G0 transfer to seven unseen T-shirts, without further skill acquisition or adaptation.",
    "resultsScope": "Unfolding success on seven unseen garments · 105 trials per method",
    "manualResult": "Under challenging manual resets, success rises from 28.6% (10/35) for the Base Agent to 85.7% (30/35) for SkillGEM.",
    "galleryTitle": "Across garments, sizes, and configurations",
    "protocol": "Each garment has 10 Automatic Reset and 5 Manual Reset episodes. Automatic Reset lifts and releases the garment; Manual Reset adds challenging folds and self-occlusion. The action budget is 12 for small garments and 20 for medium and large garments.",
    "successCriterion": "Success requires both sleeves extended and the body broadly spread, without substantial folds or severe wrinkles. Minor local wrinkles are permitted.",
    "resultsCaption": "Unfolding success rate by garment. Bars compare the Base Agent and SkillGEM; labels give successful episodes out of 15 (10 automatic and 5 manual resets). G0 is the source garment; G1–G7 are unseen.",
    "footer": "SkillGEM · Project page"
  },
  "framework": {
    "autoplay": false,
    "stepDuration": 12000,
    "viewBox": [
      0,
      0,
      1500,
      627.12
    ],
    "overview": {
      "title": "From experience to reusable skills",
      "body": "Failure evidence guides which surprising action effects are retained. All skill acquisition uses one source T-shirt."
    },
    "steps": [
      {
        "id": "explore",
        "label": "Explore",
        "title": "Record actions and their effects",
        "body": "On G0, the agent samples ranked actions and records the current observation, stated intention, action, and resulting observation. Higher-ranked actions are preferred, while lower-ranked candidates still have a chance to be tried.",
        "viewBox": [
          0,
          0,
          389,
          627.12
        ],
        "connectors": []
      },
      {
        "id": "failures",
        "label": "Failures",
        "title": "Collect recurring difficulties",
        "body": "After exploration, a coding agent analyzes the recorded trajectories offline. Repeatedly stuck configurations and observations with limited progress form a failure library that guides subsequent mining.",
        "viewBox": [
          414,
          0,
          426,
          240
        ],
        "connectors": [
          "branches"
        ]
      },
      {
        "id": "surprises",
        "label": "Surprises",
        "title": "Compare intention with outcome",
        "body": "The agent compares its original intention with the observed physical changes. Unanticipated effects become candidate action–effect relationships, including useful changes in unsuccessful interactions.",
        "viewBox": [
          414,
          262,
          426,
          365.12
        ],
        "connectors": [
          "branches"
        ]
      },
      {
        "id": "verify",
        "label": "Verify",
        "title": "Keep effects that could help",
        "body": "Candidate effects are assessed against the failure library. Useful relationships are retained with their executed actions and supporting evidence; surprises without a relevant use are discarded.",
        "viewBox": [
          865,
          0,
          278,
          627.12
        ],
        "connectors": [
          "failure-input",
          "surprise-input"
        ]
      },
      {
        "id": "skills",
        "label": "Skills",
        "title": "Consolidate observation-conditioned skills",
        "body": "Skills specify when to use them, how to act, and when to stop. The library is acquired on G0 and frozen for evaluation on G1–G7.",
        "viewBox": [
          1168,
          0,
          332,
          627.12
        ],
        "connectors": [
          "skill-output"
        ]
      }
    ]
  },
  "results": {
    "gem": {
      "successes": 98,
      "trials": 105,
      "rate": 93.3
    },
    "base": {
      "successes": 55,
      "trials": 105,
      "rate": 52.4
    }
  },
  "opening": {
    "enabled": true,
    "animateLogo": true,
    "duration": 4750,
    "phases": [
      "Mining experience",
      "Uncovering unexpected effects",
      "Discovering reusable skills",
      "SkillGEM"
    ],
    "controls": {
      "pause": "Pause",
      "resume": "Resume",
      "skip": "Skip intro",
      "play": "Watch intro"
    },
    "completeStatus": "Opening complete. SkillGEM paper title and project content are now available."
  },
  "methodDetails": {
    "title": "Inside the method",
    "chapters": [
      {
        "id": "exploration",
        "label": "Exploration"
      },
      {
        "id": "mining",
        "label": "Effect mining"
      },
      {
        "id": "transfer",
        "label": "Skills"
      }
    ],
    "exploration": {
      "title": "Explore beyond the top-ranked action",
      "intro": "The agent proposes several ways to act on the same observation. Sampling across their ranks broadens the physical experience available for skill discovery.",
      "figureCaption": "Figure 4. Diversity-oriented exploration on the source T-shirt. Select a step to inspect the corresponding part of the original figure.",
      "alt": "Figure 4: propose and rank actions, sample a rank, execute the selected action, and record its intention and outcome in a loop.",
      "overview": "Higher-ranked actions remain more likely, while every lower-ranked candidate retains a nonzero chance of being tried.",
      "steps": [
        {
          "id": "propose",
          "letter": "a",
          "title": "Propose & rank",
          "body": "Given the current RGB observation and goal image, the base agent proposes candidate actions. Each has an anticipated physical effect and a rank.",
          "image": "public/images/exploration-propose.webp",
          "alt": "Figure 4a. The agent proposes three actions from the current observation and goal image.",
          "bounds": [
            0,
            0,
            43.714,
            56.949
          ],
          "shortLabel": "Propose"
        },
        {
          "id": "sample",
          "letter": "b",
          "title": "Sample an action",
          "body": "SkillGEM samples from a rank-biased distribution. The example selects the second-ranked action, “Pull the corner out,” instead of always choosing rank one.",
          "image": "public/images/exploration-sample.webp",
          "alt": "Figure 4b. Rank-biased sampling selects the second-ranked candidate, Pull the corner out.",
          "bounds": [
            46.714,
            0,
            53.286,
            56.949
          ],
          "shortLabel": "Sample"
        },
        {
          "id": "execute",
          "letter": "c",
          "title": "Execute & observe",
          "body": "The selected action is executed through the existing robot control interface. A new observation captures what physically changed.",
          "image": "public/images/exploration-execute.webp",
          "alt": "Figure 4c. The robot executes the second candidate action and observes the resulting garment configuration.",
          "bounds": [
            46.714,
            60.83,
            53.286,
            39.17
          ],
          "shortLabel": "Execute"
        },
        {
          "id": "record",
          "letter": "d",
          "title": "Record the interaction",
          "body": "Store the before observation, pre-execution intention, executed action, and after observation. A coding agent later analyzes these records offline for recurring difficulties and unexpected effects.",
          "image": "public/images/exploration-record.webp",
          "alt": "Figure 4d. Before and after observations are stored with the original intention and action.",
          "bounds": [
            0,
            60.83,
            43.714,
            39.17
          ],
          "shortLabel": "Record"
        }
      ],
      "detailsLabel": "The sampling rule and the interaction record",
      "recordLabel": "Each record contains",
      "recordFields": [
        {
          "symbol": "o",
          "subscript": "t",
          "label": "Before observation"
        },
        {
          "symbol": "i",
          "subscript": "t",
          "label": "Stated intention"
        },
        {
          "symbol": "a",
          "subscript": "t",
          "label": "Executed action"
        },
        {
          "symbol": "o",
          "subscript": "t+1",
          "label": "After observation"
        }
      ],
      "mobileOverviewTitle": "A broader exploration loop"
    },
    "mining": {
      "title": "Not every surprise is a skill",
      "intro": "Compare the original intention with the observed change, then ask whether the unexpected effect could resolve a recurring difficulty in the failure library.",
      "figureCaption": "Figure 5. Pulling a sleeve also unfolds the body; pulling the hem only rotates the garment. Blue arrows show executed actions. The dashed outline in panel B marks the previous pose.",
      "cases": [
        {
          "id": "useful",
          "letter": "A",
          "label": "Useful surprise",
          "image": "public/images/surprise-useful.webp",
          "actionImage": "public/images/surprise-useful-action.webp",
          "checkImage": "public/images/surprise-useful-check.webp",
          "alt": "Figure 5A: pulling a sleeve also unfolds the collapsed body. This resolves a relevant difficulty, so the candidate is kept.",
          "actionAlt": "Original Figure 5A action and outcome: pulling the sleeve also unfolds the whole body.",
          "checkAlt": "Original Figure 5A failure check: the effect addresses a challenging configuration and is retained.",
          "intention": "“Pull the sleeve out.”",
          "effect": "The collapsed body also unfolds. This change goes beyond the stated intention.",
          "decision": "Keep the candidate: the effect addresses a challenging configuration in the failure library.",
          "verdict": "Keep"
        },
        {
          "id": "random",
          "letter": "B",
          "label": "Random surprise",
          "image": "public/images/surprise-random.webp",
          "actionImage": "public/images/surprise-random-action.webp",
          "checkImage": "public/images/surprise-random-check.webp",
          "alt": "Figure 5B: pulling the hem only rotates the shirt, without resolving a relevant difficulty. The candidate is discarded.",
          "actionAlt": "Original Figure 5B action and outcome: pulling the hem rotates the shirt. A dashed outline marks the previous pose.",
          "checkAlt": "Original Figure 5B failure check: the rotation does not resolve the relevant failures, so it is discarded.",
          "intention": "“Pull the hem out.”",
          "effect": "The shirt rotates, without resolving the relevant manipulation difficulty.",
          "decision": "Discard the candidate: surprise alone does not establish a reusable strategy.",
          "verdict": "Discard"
        }
      ],
      "detailsLabel": "How the paper describes a physical effect",
      "effectDescription": "An effect specifies a visually grounded region, an observable property, and its qualitative change.",
      "effectFields": [
        {
          "symbol": "r",
          "label": "Garment region"
        },
        {
          "symbol": "p",
          "label": "Observable property"
        },
        {
          "symbol": "δ",
          "label": "Qualitative change"
        }
      ],
      "effectExample": "For example, (left sleeve, exposure, ↑) means that the left sleeve becomes more visible."
    },
    "transfer": {
      "title": "Skills discovered by SkillGEM",
      "intro": ""
    }
  }
};
