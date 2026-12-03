import { GRAMMAR, GRAMMAR_COURSES } from "./grammar";
import { registerContent } from "../lib/contentOverrides";

registerContent("grammar", GRAMMAR, ...GRAMMAR_COURSES.map((course) => course.points));

export * from "./grammar";
