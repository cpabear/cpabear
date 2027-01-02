// The task-based simulations in the home page's preview (SimulationPreview.tsx),
// one for each exam section. They are some of the ones to practice with
// (simulations/), written short enough for one to fit the preview without
// scrolling (simulations.test.ts beside this file checks that).

import { simulations as aud } from "@site/simulations/aud/aud-09";
import { simulations as bar } from "@site/simulations/bar/bar-09";
import { simulations as far } from "@site/simulations/far/far-09";
import { simulations as isc } from "@site/simulations/isc/isc-09";
import { simulations as reg } from "@site/simulations/reg/reg-09";
import { simulations as tcp } from "@site/simulations/tcp/tcp-09";
import type { ExamSectionId } from "@cpabear/core/sections";
import type { TbsQuestion } from "@cpabear/core/simulation/types";

export const SIMULATIONS: Record<ExamSectionId, TbsQuestion> = {
  far: far[0],
  aud: aud[0],
  reg: reg[0],
  bar: bar[0],
  isc: isc[0],
  tcp: tcp[0],
};
