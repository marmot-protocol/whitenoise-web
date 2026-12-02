import { describe, expect, it } from "vitest";
// @ts-expect-error untyped Node script
import { checkMessages, compareShapes } from "./check-translations.mjs";

const en = { a: "Hi {name}", list: ["x", "y {n}"], nested: { b: "B" } };

describe("checkMessages", () => {
    it("accepts a faithful partial translation and reports gaps", () => {
        const result = checkMessages(en, { a: "Hallo {name}", list: ["", "y {n}"] });
        expect(result.errors).toEqual([]);
        expect(result.missing).toEqual(["list[0]", "nested.b"]);
    });

    it("fails on extra keys, extra array items, shape and placeholder drift", () => {
        const { errors } = checkMessages(en, {
            a: "Hallo {nom}",
            list: ["x", "y {n}", "z"],
            nested: "B",
            extra: "1",
        });
        expect(errors).toEqual(
            [
                "list[2]: extra item not present in English",
                "a: placeholders {nom} differ from English {name}",
                "nested: expected an object, found string",
                "extra: extra key not present in English",
            ].sort((x, y) => errors.indexOf(x) - errors.indexOf(y))
        );
        expect(errors).toHaveLength(4);
    });

    it("fails on non-string values where English has a string", () => {
        expect(checkMessages(en, { a: 3 }).errors[0]).toContain("a: expected a string");
    });
});

it("keeps numbered policy headings so the linked sections still exist", () => {
    expect(compareShapes("## 1. Overview\n", "## 1. Überblick\n")).toEqual([]);
    expect(compareShapes("## 1. Overview\n", "## Abschnitt 1. Überblick\n")).toEqual([
        "numbered headings 1 vs ",
    ]);
});
